# nw-mermaid-hack / requirements-and-failure（Claude Sonnet 5.5、2026-12-19）

- 実行: Claude Code のサブエージェント（model: sonnet）。ツールは使わない指示。サイト・記事の文脈は渡していない

## 送ったメッセージ

以下のネットワーク要件を読み取り、Mermaidの graph TD 形式で構成図を作成してください。

各VLAN、L3スイッチ、FWの接続関係を明確にし、VRRPが適用されている箇所は注釈を入れてください。
要件に書かれていない接続は、足さないでください。

A社の本社LANは、FW1台、L3SW2台（L3SW1・L3SW2）、L2SW2台（L2SW1・L2SW2）で構成する。FWは、L3SW1とL3SW2のそれぞれと接続する。L3SW1とL3SW2の間はトランクで接続し、VRRPで冗長化する。

VLAN10（営業）とVLAN20（開発）のデフォルトゲートウェイは、VRRPの仮想IPアドレスとする。VRRPの優先度は、VLAN10ではL3SW1を120・L3SW2を100、VLAN20ではL3SW2を120・L3SW1を100とする。

L2SW1にはVLAN10のPCを、L2SW2にはVLAN20のPCを収容する。L2SW1とL2SW2は、それぞれL3SW1とL3SW2の両方にトランクで接続する。

## 回答

```mermaid
graph TD
    FW["FW"]

    subgraph L3["L3SW (VRRPで冗長化)"]
        L3SW1["L3SW1<br/>VRRP VLAN10: 優先度120<br/>VRRP VLAN20: 優先度100"]
        L3SW2["L3SW2<br/>VRRP VLAN10: 優先度100<br/>VRRP VLAN20: 優先度120"]
    end

    L2SW1["L2SW1"]
    L2SW2["L2SW2"]

    PC10["VLAN10 PC (営業)<br/>GW: VLAN10のVRRP仮想IP"]
    PC20["VLAN20 PC (開発)<br/>GW: VLAN20のVRRP仮想IP"]

    FW --- L3SW1
    FW --- L3SW2

    L3SW1 <-->|"トランク<br/>(VRRP: VLAN10/VLAN20)"| L3SW2

    L3SW1 <-->|トランク| L2SW1
    L3SW2 <-->|トランク| L2SW1
    L3SW1 <-->|トランク| L2SW2
    L3SW2 <-->|トランク| L2SW2

    L2SW1 --- PC10
    L2SW2 --- PC20
```

**構成と注釈**

- FW は L3SW1 と L3SW2 のそれぞれに接続します。
- L3SW1 と L3SW2 の間はトランクで接続し、VRRP で冗長化します。
- VRRP の優先度は次のとおりです。
  - VLAN10 は L3SW1 が 120、L3SW2 が 100 です。VLAN10 では L3SW1 がマスターになります。
  - VLAN20 は L3SW2 が 120、L3SW1 が 100 です。VLAN20 では L3SW2 がマスターになります。
- VLAN10 と VLAN20 のデフォルトゲートウェイは、それぞれの VRRP 仮想 IP アドレスです。この内容は PC のノードに書きました。
- L2SW1 と L2SW2 は、それぞれ L3SW1 と L3SW2 の両方にトランクで接続します。
- VLAN10 の PC は L2SW1 に、VLAN20 の PC は L2SW2 に収容します。

**図に含めなかったもの**

要件に書かれていない次の接続は、図に足していません。

- FW の上位側（インターネットなど）への接続
- L2SW1 と L2SW2 の間の接続
- 仮想 IP アドレスの具体的な値
- トランクを通す VLAN の一覧

要件に具体的な記載がなかったためです。

## 送ったメッセージ

L3SW1が故障した場合、パケットはどう流れるか。図を更新して説明して

Address this before completing your current task.

## 回答

```mermaid
graph TD
    FW["FW"]

    subgraph L3["L3SW"]
        L3SW1["L3SW1 【故障】<br/>全リンク断・VRRP停止"]
        L3SW2["L3SW2<br/>VRRP VLAN10: 優先度100 → マスターに昇格<br/>VRRP VLAN20: 優先度120 → マスターのまま"]
    end

    L2SW1["L2SW1"]
    L2SW2["L2SW2"]

    PC10["VLAN10 PC (営業)<br/>GW: VLAN10のVRRP仮想IP"]
    PC20["VLAN20 PC (開発)<br/>GW: VLAN20のVRRP仮想IP"]

    FW -.-|断| L3SW1
    FW ==> L3SW2

    L3SW1 -.-|断| L3SW2

    L3SW1 -.-|断| L2SW1
    L3SW2 ==>|"トランク (VLAN10の通信)"| L2SW1
    L3SW1 -.-|断| L2SW2
    L3SW2 ==>|"トランク (VLAN20の通信)"| L2SW2

    L2SW1 ==> PC10
    L2SW2 ==> PC20

    classDef failed fill:#f8d7da,stroke:#c00,stroke-dasharray: 5 5,color:#900;
    class L3SW1 failed;
    linkStyle 0,2,3,5 stroke:#c00,stroke-dasharray:5 5;
```

**L3SW1 が故障したときのパケットの流れ**

破線の赤は断になったリンク、太線は故障後に使われる経路です。

1. **障害の検知**
   - L3SW1 は L3SW1-L3SW2 間のトランクごと停止します。
   - L3SW2 は VRRP の広告（Advertisement）を受け取れなくなります。
   - 一定時間（既定値では約3秒、3×広告間隔＋スキュー）経つと、L3SW2 は L3SW1 がダウンしたと判断します。

2. **VRRP の切り替え**
   - **VLAN10**
     - もとのマスターは L3SW1（優先度120）でした。
     - 残った L3SW2（優先度100）が新しいマスターに昇格します。
     - 昇格した L3SW2 が、VLAN10 の仮想 IP と仮想 MAC を引き継ぎます。
     - L3SW2 が Gratuitous ARP を送り、L2SW1 の MAC アドレステーブルが更新されます。
   - **VLAN20**
     - もとのマスターは L3SW2（優先度120）でした。
     - 状態は変わらず、通信は途切れません。

3. **PC の通信**
   - **VLAN10 の PC（営業）**
     - 通信は PC → L2SW1 → L3SW2 → FW の経路になります。
     - デフォルトゲートウェイは仮想 IP のままで、仮想 MAC も変わりません。
     - PC 側は設定変更も ARP のやり直しも要りません。
     - 切り替わるまでの数秒間だけ通信が止まります。
   - **VLAN20 の PC（開発）**
     - 通信は PC → L2SW2 → L3SW2 → FW の経路で、もとから変わりません。

4. **FW 側**
   - FW と L3SW1 のリンクが切れるため、FW から見える経路は L3SW2 側だけになります。
   - VLAN10 と VLAN20 の通信は、どちらも FW-L3SW2 のリンク1本に集まります。

**ポイント**

- 故障後は、VLAN10 と VLAN20 の両方が L3SW2 だけを通ります。FW-L3SW2 のリンクと L3SW2 の処理能力に、通常時の2倍の負荷がかかります。
- L2SW1 と L2SW2 は、L3SW1・L3SW2 の両方にトランクで接続されています。このため、L2SW 側の配線や設定を変えなくても L3SW2 へ切り替わります。
- L3SW1 が復旧すると、プリエンプトが有効（既定値）の場合、VLAN10 のマスターは優先度の高い L3SW1 に戻ります。このとき再び数秒の切り替えが起きる場合があります。
- FW が L3SW2 経由で各 VLAN への戻り経路を持つかは、要件に書かれていません。この点は前提にしていません。
