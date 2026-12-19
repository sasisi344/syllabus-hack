# aws-concept-metaphor-hack / subnet-route（Claude Sonnet 5.5、2026-12-19）

- 実行: Claude Code のサブエージェント（model: sonnet）。ツールは使わない指示。サイト・記事の文脈は渡していない

## 送ったメッセージ

以下の要件をMermaidのgraph TDで図示してください。
題目: Public/Private Subnetの経路設計

要件:
- Public Subnet: ALB配置、Internet Gatewayに接続
- Private Subnet: EC2配置、NAT Gateway経由で外向き通信のみ許可
- DB Subnet: RDS配置、EC2からのみ到達可

制約:
- 境界(Subnet/VPC)をサブグラフで表現
- 許可通信のみ実線、禁止・非直結は注記

## 回答

```mermaid
graph TD
    Internet((Internet))

    subgraph VPC["VPC (例: 10.0.0.0/16)"]
        IGW["Internet Gateway"]

        subgraph PUB["Public Subnet (例: 10.0.0.0/24)"]
            ALB["ALB"]
            NAT["NAT Gateway"]
            N1>"注記: ルートテーブルの 0.0.0.0/0 は IGW"]
        end

        subgraph PRI["Private Subnet (例: 10.0.1.0/24)"]
            EC2["EC2"]
            N2>"注記: ルートテーブルの 0.0.0.0/0 は NAT GW<br/>注記: Internet からの直接の着信は禁止"]
        end

        subgraph DBS["DB Subnet (例: 10.0.2.0/24)"]
            RDS[("RDS")]
            N3>"注記: インターネット向けの経路なし (IGW・NAT GW に非直結)<br/>注記: SG は EC2 の SG からのみ許可"]
        end
    end

    Internet <-->|"HTTP/HTTPS"| IGW
    IGW <--> ALB
    ALB -->|"転送"| EC2
    EC2 -->|"外向き通信のみ"| NAT
    NAT --> IGW
    EC2 -->|"DBポート (例: 3306/5432)"| RDS

    classDef note fill:#fff8dc,stroke:#c9a200,color:#333;
    class N1,N2,N3 note;
```

**図の読み方**

- 実線は許可された通信だけです。
  - Internet と IGW と ALB は、インバウンドもレスポンスも通ります。
  - ALB から EC2 へは転送されます。
  - EC2 から NAT GW、IGW を通る外向き通信が、Private Subnet の唯一の外部経路です。
  - EC2 から RDS へは、DB ポートだけ通ります。
- 禁止の通信と非直結の関係は、線を引かず黄色の注記で示しました。
  - Internet から EC2 への直接の着信はありません。
  - DB Subnet にはインターネット向けの経路がありません。
  - RDS には EC2 の SG からの通信だけを許可します。
- NAT Gateway は Public Subnet に置きます。NAT GW 自体が IGW を経由して外に出るためです。
- 実運用では冗長化のため、AZ ごとに Subnet と NAT GW を分けます。この図では省略しています。
