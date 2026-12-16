(function (global) {
  "use strict";

  // =========================================================================
  // ノーマルミッション定義（初期6 + ユーザー追加19 + 同根拠60 = 計85ミッション）
  // テーマ（theme）は島のSVG要素と連動します
  // =========================================================================
  const NORMAL_MISSIONS = [
    // =======================================================================
    // 🌊 海エリア（初期2 + 指定6 + 同根拠20 = 計28）
    // =======================================================================
    {
      id: "sea-user-1",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      isFeatured: true,
      title: "プラスチックを分別する",
      description: "おうちや学校で出たプラスチック製容器やごみを、種類ごとに正しく分別しよう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんなプラスチックをどうやって分別したか書いてみよう。",
      expectedCategories: ["pet_bottle", "waste"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（海のプラごみが減り、リサイクル習慣が定着！）",
      resultText: "プラスチックを分別することで、プラスチックを適切に再資源化される量が増える",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。\n【結果】プラスチックを分別することで、プラスチックを適切に再資源化される量が増える。"
    },
    {
      id: "sea-user-2",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      isFeatured: true,
      title: "ペットボトルを丸める、ラベルを剥がす（写真とる）",
      description: "飲み終わったペットボトルの中を軽くすすぎ、キャップとラベルを外して小さく丸めた写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "ラベルをはがしてつぶしてみた感想や工夫を書こう。",
      expectedCategories: ["pet_bottle", "waste"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（海岸にプラ回収ボックスが登場し、海が澄んできた！）",
      resultText: "プラスチックであるペットボトルを再資源化しやすくし、量を増やす。",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。\n【結果】プラスチックであるペットボトルを再資源化しやすくし、量を増やす。"
    },
    {
      id: "sea-user-3",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      isFeatured: true,
      title: "ゴミを捨てにいく（ゴミまとめた写真をとる）",
      description: "散らかりやすいプラスチックなどのごみを自分から1か所にまとめて、ごみ箱・集積所へ捨てにいこう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "まとめたゴミの中にどんなプラスチックがあったか気づいたことを書こう。",
      expectedCategories: ["waste", "pet_bottle"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（砂浜の漂着ごみが減り、カニや海鳥が戻ってきた！）",
      resultText: "自分からゴミを適切に分別することで、プラスチックで環境が汚染されるという問題に気づくことができる",
      biodiversityBasis:
        "【根拠・効果】プラスチックなどの海洋生物が誤って飲み込んでしまう物などを自分から捨てる習慣をつける。\n【結果】自分からゴミを適切に分別することで、プラスチックで環境が汚染されるという問題に気づくことができる。"
    },
    {
      id: "sea-user-4",
      kind: "normal",
      area: "sea",
      theme: "sea_acidification",
      isFeatured: true,
      title: "自分が保持している植物に水をやる（写真とる）",
      description: "おうちやベランダで育てている自分の植物に水やりをして、元気な様子を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな植物に水をあげた？葉の色や土の様子を書いてみよう。",
      expectedCategories: ["plant_nature", "veggie_food"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（CO2吸収への関心が高まり、海のサンゴと貝を守りはじめた！）",
      resultText: "自分が保持している植物を育てることで、二酸化炭素を削減させる植物への関心を増やす",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴなど石灰質の殻や骨格をつくる生き物の成長に影響が出ている。\n【結果】自分が保持している植物を育てることで、二酸化炭素を削減させる植物への関心を増やす。"
    },
    {
      id: "sea-user-5",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      isFeatured: true,
      title: "マイバックを買い物に持っていく",
      description: "レジ袋のかわりにマイバッグ（エコバッグ）を持って買い物に行き、マイバッグの写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんなマイバッグを使った？レジ袋を何枚減らせたか書いてみよう。",
      expectedCategories: ["waste", "veggie_food"],
      photoHint: "マイバッグ・エコバッグ（または買い物した食材が入った袋）",
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（レジ袋の流出が減り、ウミガメたちが安全に！）",
      resultText: "レジ袋の使用を減らすことでポイ捨てが減り、海に流れて海の生物に絡まったり食べて喉につまらせることを減らします",
      biodiversityBasis:
        "【根拠・効果】レジ袋の使用を減らすことでポイ捨てが減り、海に流れて海の生物に絡まったり食べて喉につまらせることを減らします。"
    },
    {
      id: "sea-user-6",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      isFeatured: true,
      title: "バイオプラスチックの商品を探す",
      description: "バイオマスマーク（バイオプラスチック表示）がついたボトル・容器・包装などの商品を探して写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな商品にバイオプラスチックが使われていた？植物由来マークを見つけた場所を書こう。",
      expectedCategories: ["pet_bottle", "waste", "veggie_food"],
      photoHint: "バイオプラスチック製のボトル・容器・包装・日用品",
      pillar: "species",
      growthText: "海エリア Lv+1（脱・石油プラスチックでCO2が減り、生き物を守る！）",
      resultText: "石油からプラスチックを減らしてCO2を減らし、生き物の絶滅を減らします",
      biodiversityBasis:
        "【根拠・効果】石油からプラスチックを減らしてco2を減らして生き物の絶滅を減らします。"
    },
    // 初期2問（海）
    {
      id: "norm-sea-1",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      title: "マイボトルやマイバッグで使い捨てプラを減らそう",
      description: "マイボトル・エコバッグ、または繰り返し使える容器を使っている写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "プラスチックごみを海へ流さないためにどんな工夫をした？",
      expectedCategories: ["pet_bottle", "waste"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（海のゴミが減り、澄んだ青い水と海藻が復活！）",
      resultText: "使い捨てプラスチックの消費自体を減らし、海へ流れ出るごみを防ぐ。",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。陸でのプラ削減でウミガメや海鳥の誤飲・絡まり事故を直接減らせます。"
    },
    {
      id: "norm-sea-2",
      kind: "normal",
      area: "sea",
      theme: "sea_acidification",
      title: "海のめぐみ（魚・海藻・貝）や水辺の生き物をとろう",
      description: "お魚やわかめ・海苔・貝などの海の食材、または海や川の水辺の写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな海の生き物・食べ物？貝や海藻を守るためにできることも書こう。",
      expectedCategories: ["veggie_food", "creature", "plant_nature"],
      pillar: "species",
      growthText: "海エリア Lv+1（魚の群れや貝・海藻が暮らす豊かな海に発展！）",
      resultText: "海藻の藻場や貝・サンゴの環境を意識し、海の食物連鎖を守ることにつながる。",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収による海水酸性化は貝やサンゴに影響を与えます。海藻や海の生き物への関心を高め、CO2削減と持続可能な漁業を応援しよう。"
    },

    // --- 海・同根拠ミッション 20個（プラ誤飲防止・再資源化 10個 / 植物水やり・CO2削減・海洋酸性化防止 10個） ---
    {
      id: "sea-ext-1",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      title: "ペットボトルのキャップを別回収用に集めよう",
      description: "外したプラスチックキャップをまとめて保管・回収ボックスへ入れる写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "何個くらい集まった？キャップと本体を分ける理由を書いてみよう。",
      expectedCategories: ["pet_bottle", "waste"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（小さなプラごみの流出が防がれた！）",
      resultText: "素材の違うプラスチックを分別することで再資源化の品質と量が増える。",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。キャップは小鳥や魚が飲み込みやすいサイズのため、分別回収が重要です。"
    },
    {
      id: "sea-ext-2",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      title: "食品トレイやプラ容器を洗って乾かそう",
      description: "お弁当パックや食品トレイを水洗いして、リサイクルできるように乾かした写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな容器を洗った？きれいなプラが資源になることを書こう。",
      expectedCategories: ["waste", "pet_bottle"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（リサイクル資源が増え、海がさらにきれいに！）",
      resultText: "汚れを落として分別することで、適切に再資源化されるプラスチック量が増える。",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。洗って資源に出すことで焼却・埋立や海洋流出を防げます。"
    },
    {
      id: "sea-ext-3",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      title: "使い捨てストローやプラカトラリーを断ろう",
      description: "マイ箸やマイストロー、またはプラ袋なしでお買い物した様子を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな使い捨てプラスチックを減らせたかな？",
      expectedCategories: ["waste", "pet_bottle", "veggie_food"],
      pillar: "species",
      growthText: "海エリア Lv+1（ウミガメが安心して泳げる海へ！）",
      resultText: "細かな使い捨てプラを減らし、海洋生物の誤飲リスクを根本から減らす。",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。ストローや袋は海の中でクラゲなどと見分けがつきにくく誤飲の原因になります。"
    },
    {
      id: "sea-ext-4",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      title: "詰め替え用パックを選んでプラ容器を減らそう",
      description: "シャンプーや洗剤などの詰め替え商品、またはボトルを繰り返し使っている写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どのくらいプラスチックが減らせそうか書いてみよう。",
      expectedCategories: ["waste", "pet_bottle"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（プラスチックごみの総量が大きく減った！）",
      resultText: "新しいプラスチック容器の使用量を減らし、ごみ全体の排出量を抑える。",
      biodiversityBasis:
        "【根拠・効果】プラスチックなどの海洋生物が誤って飲み込んでしまう物を減らし、ごみを適切に管理・削減する習慣をつけることで海の汚染を防げます。"
    },
    {
      id: "sea-ext-5",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      title: "プラ製マーク（プラ）を探して分別チェックしよう",
      description: "お菓子の袋や包装についている「プラ」マークを見つけて写真をとり、正しく分別しよう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どの商品にプラマークがあった？何ごみに分別したか書こう。",
      expectedCategories: ["waste", "pet_bottle"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（正しい分別が広がり、再資源化率アップ！）",
      resultText: "自分でマークを確認して分別することでプラスチック汚染への気づきが深まる。",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。表示を見て分別する習慣が、適切な再資源化につながります。"
    },
    {
      id: "sea-ext-6",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      title: "街や通学路の落ちているごみを1つ拾って捨てよう",
      description: "道ばたや公園に落ちていた風で飛ばされそうなごみを拾ってゴミ箱へ捨てた記録をとろう（ゴミ箱や拾った物の写真）。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どこに落ちていて、何のゴミだった？川や海に流れる前に止められたね！",
      expectedCategories: ["waste", "pet_bottle"],
      pillar: "species",
      growthText: "海エリア Lv+1（街から川・海へ流れるごみを水際でストップ！）",
      resultText: "自分からごみを拾って捨てることで、プラスチックによる環境汚染の問題に気づける。",
      biodiversityBasis:
        "【根拠・効果】プラスチックなどの海洋生物が誤って飲み込んでしまう物などを自分から捨てる習慣をつけることで、街から海への流出を直接止められます。"
    },
    {
      id: "sea-ext-7",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      title: "おうちのゴミ箱の分別ルールを整えよう",
      description: "燃えるごみ・プラスチック・ペットボトルなど、分けやすく並べたゴミ箱の写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな分別ルールにした？家族みんなで分けやすい工夫を書こう。",
      expectedCategories: ["waste", "pet_bottle"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（家庭からのプラ資源リサイクルがスムーズに！）",
      resultText: "分別しやすい環境をつくることで、プラスチックが適切に再資源化される量が増える。",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。家庭内で確実に分別することが再資源化量を増やす第一歩です。"
    },
    {
      id: "sea-ext-8",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      title: "スーパーの資源回収ボックスにペットボトル・トレイを出そう",
      description: "お店のリサイクル回収コーナーにきれいにした容器やペットボトルを出す写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どこに持っていって、何を回収ボックスに入れたか書こう。",
      expectedCategories: ["pet_bottle", "waste"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（街と海をつなぐリサイクル循環が完成！）",
      resultText: "丸めてラベルを剥がしたペットボトルなどを確実に資源ルートへ届けられる。",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。店頭回収に出すことで高品質な再資源化量が増えます。"
    },
    {
      id: "sea-ext-9",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      title: "マイクロプラスチック対策：天然素材の道具を使おう",
      description: "たわし・セルローススポンジ・木や竹のブラシなど、プラが出にくい掃除・台所用品をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな素材でできている？水といっしょにプラが流れない工夫を書こう。",
      expectedCategories: ["waste", "plant_nature"],
      pillar: "species",
      growthText: "海エリア Lv+1（目に見えないマイクロプラスチックも減少！）",
      resultText: "排水から海へ流れる微細なプラスチックごみを減らし、海の小さな生き物を守る。",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。削れたスポンジ片なども小魚や貝が誤飲するため、自然素材が有効です。"
    },
    {
      id: "sea-ext-10",
      kind: "normal",
      area: "sea",
      theme: "sea_plastic",
      title: "風で飛ばないようゴミ袋の口をしっかり結んで出そう",
      description: "ゴミ出しの日に、プラスチックごみが飛び散らないようきっちりまとめた袋の写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "飛んでいきやすいプラごみが出ないよう工夫したことを書こう。",
      expectedCategories: ["waste", "pet_bottle"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（風やカラスによる街中のごみ散乱がゼロに！）",
      resultText: "自分で責任をもってごみをまとめて捨てる習慣がつき、環境汚染を防げる。",
      biodiversityBasis:
        "【根拠・効果】プラスチックなどの海洋生物が誤って飲み込んでしまう物などを自分から捨てる習慣をつけることで、強風で川や海へ飛ぶごみを防ぎます。"
    },

    {
      id: "sea-ext-11",
      kind: "normal",
      area: "sea",
      theme: "sea_acidification",
      title: "育てている植物の葉っぱを観察して水やりしよう",
      description: "観葉植物や鉢植えに水をやり、光合成をする葉の表面やツヤをよく観察して写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "水やりの前とあとで植物の様子はどう変わったかな？",
      expectedCategories: ["plant_nature", "veggie_food"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（サンゴ礁の白化がおさまり、彩りが戻ってきた！）",
      resultText: "植物を大切に育てることで、二酸化炭素を削減させる植物への関心が増える。",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴなど石灰質の殻や骨格をつくる生き物の成長に影響が出ているため、CO2を吸収する植物への関心が重要です。"
    },
    {
      id: "sea-ext-12",
      kind: "normal",
      area: "sea",
      theme: "sea_acidification",
      title: "植物の葉のホコリをやさしく拭いて光合成を助けよう",
      description: "お部屋の観葉植物などの葉を濡らした布でやさしく拭いて、元気になった姿を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "葉をきれいにするとどうなるか（光合成とCO2吸収）を書いてみよう。",
      expectedCategories: ["plant_nature"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（海水の酸性化を食い止める緑の力アップ！）",
      resultText: "光合成を助ける手入れを通じて、二酸化炭素を減らす植物の働きへの関心が増える。",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴなど石灰質の殻や骨格をつくる生き物の成長に影響が出ているため、植物がCO2を吸う力を応援しよう。"
    },
    {
      id: "sea-ext-13",
      kind: "normal",
      area: "sea",
      theme: "sea_acidification",
      title: "苗木や小さな鉢植えを太陽の当たる場所へ動かそう",
      description: "育てている植物がしっかり日光を浴びられる場所へ置いて、水やりした写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "日当たりと植物の元気さの関係に気づいたことを書こう。",
      expectedCategories: ["plant_nature", "veggie_food"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（貝類が殻を丈夫に育てられる海へ！）",
      resultText: "植物の育て方を工夫することで、CO2を削減する植物への関心がさらに高まる。",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴなど石灰質の殻や骨格をつくる生き物の成長に影響が出ているから。"
    },
    {
      id: "sea-ext-14",
      kind: "normal",
      area: "sea",
      theme: "sea_acidification",
      title: "植物の新しい芽・つぼみを見つけて記録しよう",
      description: "水やりを続けている植物や庭の木から出た新芽・つぼみの写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どこに新芽が出た？育っていく植物への思いを綴ろう。",
      expectedCategories: ["plant_nature", "veggie_food"],
      pillar: "species",
      growthText: "海エリア Lv+1（海の中のサンゴや海草も元気に成長中！）",
      resultText: "植物の成長を実感することで、二酸化炭素を減らす植物への関心が増える。",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴなど石灰質の殻や骨格をつくる生き物の成長に影響が出ているから。"
    },
    {
      id: "sea-ext-15",
      kind: "normal",
      area: "sea",
      theme: "sea_acidification",
      title: "夏や日差しの強い日にグリーンカーテンや鉢に水をあげよう",
      description: "朝顔・ゴーヤ・ツタやプランターの植物に水やりして、涼しい緑陰の様子をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "植物がCO2吸収だけでなくエアコンの電気も減らしてくれることに気づいたかな？",
      expectedCategories: ["plant_nature", "veggie_food"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（CO2ダブル削減で海のサンゴがいきいき！）",
      resultText: "植物を育てることで、CO2削減や海水酸性化を防ぐ意識が高まる。",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴなど石灰質の殻や骨格をつくる生き物の成長に影響が出ているから。"
    },
    {
      id: "sea-ext-16",
      kind: "normal",
      area: "sea",
      theme: "sea_acidification",
      title: "枯れ葉や傷んだ葉を手入れして植物を元気にしよう",
      description: "育てている鉢植えの枯れた葉を取り除き、水やりしてすっきりさせた写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "お世話をして気づいた植物の元気のサインを書いてみよう。",
      expectedCategories: ["plant_nature"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（サンゴ礁に住む小さな魚たちが戻ってきた！）",
      resultText: "植物を丁寧にお世話することで、二酸化炭素を削減する植物への関心が増える。",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴなど石灰質の殻や骨格をつくる生き物の成長に影響が出ているから。"
    },
    {
      id: "sea-ext-17",
      kind: "normal",
      area: "sea",
      theme: "sea_acidification",
      title: "ハーブや豆苗・キッチン植物を水耕栽培で育てよう",
      description: "コップやトレイで育てている再生野菜やハーブに水をあげた写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "毎日水をかえて育ててみた観察記録を書こう。",
      expectedCategories: ["plant_nature", "veggie_food"],
      pillar: "genetic",
      growthText: "海エリア Lv+1（身近な緑が増えてCO2削減への輪が広がる！）",
      resultText: "室内でも植物を育てることで、二酸化炭素を削減させる植物への関心が増える。",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴなど石灰質の殻や骨格をつくる生き物の成長に影響が出ているから。"
    },
    {
      id: "sea-ext-18",
      kind: "normal",
      area: "sea",
      theme: "sea_acidification",
      title: "雨の日・節水の工夫：お米のとぎ汁や雨水を植物にあげよう",
      description: "汲み置いた水や雨水・とぎ汁などをジョウロで植物にあげる様子を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "水も植物も大切にする工夫を書いてみよう。",
      expectedCategories: ["plant_nature", "waste"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（水循環とサンゴ礁の健康が保たれた！）",
      resultText: "植物を育てる工夫を楽しみながら、二酸化炭素を減らす植物への関心が増える。",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴなど石灰質の殻や骨格をつくる生き物の成長に影響が出ているから。"
    },
    {
      id: "sea-ext-19",
      kind: "normal",
      area: "sea",
      theme: "sea_acidification",
      title: "貝殻やサンゴの仕組みを調べてメモしよう（貝料理や標本でもOK）",
      description: "アサリ・シジミ・ホタテなどの貝や海の生き物の写真をとり、酸性化との関係を調べよう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "貝の殻が何でできているか、CO2が増えるとどうなるか書いてみよう。",
      expectedCategories: ["creature", "veggie_food", "plant_nature"],
      pillar: "species",
      growthText: "海エリア Lv+1（アサリやサザエなどの貝類が砂浜に復活！）",
      resultText: "貝やサンゴの体の仕組みを知り、植物でCO2を減らす大切さへの関心が増える。",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴなど石灰質の殻や骨格をつくる生き物の成長に影響が出ているため、石灰質の殻を守る意識が重要です。"
    },
    {
      id: "sea-ext-20",
      kind: "normal",
      area: "sea",
      theme: "sea_acidification",
      title: "使わない電気を消してCO2排出をおさえ、植物と海を守ろう",
      description: "スイッチをオフにした省エネの様子、またはおうちの緑と一緒に節電した記録をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "二酸化炭素を減らすために今日実践したことを書こう。",
      expectedCategories: ["waste", "plant_nature"],
      pillar: "ecosystem",
      growthText: "海エリア Lv+1（海の酸性化が抑えられ、サンゴの森が輝く！）",
      resultText: "植物を育てることと合わせてCO2排出自体を減らし、貝やサンゴの成長を守れる。",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴなど石灰質の殻や骨格をつくる生き物の成長に影響が出ているから。"
    },

    // =======================================================================
    // 🏙️ 都市エリア（初期2 + 指定4 + 同根拠20 = 計26）
    // =======================================================================
    {
      id: "city-user-1",
      kind: "normal",
      area: "city",
      theme: "city_light",
      isFeatured: true,
      title: "カーテンを閉める",
      description: "夕方〜夜に部屋の明かりが外へ漏れないよう、カーテンをきちんと閉めた写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "カーテンを閉めると外の虫や鳥・夜空にどんないいことがあるかな？",
      expectedCategories: ["waste", "plant_nature"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（街の光害が減り、夜空に星とホタルが戻ってきた！）",
      resultText: "光害を抑えられ、夜行性の生き物や渡り鳥の行動が乱れにくくなる。",
      biodiversityBasis:
        "【根拠・効果】光害を抑えられる。夜間の過剰な人工光を防ぐことで、昆虫が街灯に集まりすぎて力尽きたり、植物・鳥の体内時計が狂ったりするのを防ぎます。"
    },
    {
      id: "city-user-2",
      kind: "normal",
      area: "city",
      theme: "city_ecomark",
      isFeatured: true,
      title: "環境マークがついた商品を買う",
      description: "エコマーク・FSC・MSC・有機JASなどの環境ラベルがついた商品を買って写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな商品にどの環境マークがついていたか書こう。",
      expectedCategories: ["waste", "veggie_food", "pet_bottle"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（環境にやさしいお店が街にオープン！）",
      resultText: "環境に配慮した商品がより販売されるようになり、社会全体がエコに変わる。",
      biodiversityBasis:
        "【根拠・効果】環境に配慮した商品がより販売される。私たちが選ぶことで企業の環境配慮が後押しされ、生息地破壊や資源の浪費が減ります。"
    },
    {
      id: "city-user-3",
      kind: "normal",
      area: "city",
      theme: "city_native",
      isFeatured: true,
      title: "ベランダに地域に応じた在来種を植栽する",
      description: "おうちのベランダや庭・プランターに、その地域にもともと生えている在来種の植物を植えて写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな在来種の植物を植えた？地域のどんな虫や鳥が来そうかな？",
      expectedCategories: ["plant_nature", "creature"],
      pillar: "species",
      growthText: "都市エリア Lv+1（ベランダの在来植物にチョウやミツバチが飛来！）",
      resultText: "生態系の立て直しの助けになり、地域の昆虫と植物のつながりが戻る。",
      biodiversityBasis:
        "【根拠・効果】生態系の立て直しの助けになる。地域の気候や土に合った在来種を植えることで、その土地の虫や鳥の食べ物・すみかが増えます。"
    },
    {
      id: "city-user-4",
      kind: "normal",
      area: "city",
      theme: "city_localfood",
      isFeatured: true,
      title: "地産地消、不揃い品を買う",
      description: "近くで作られた地元産の食材や、形が少し不揃いな野菜・果物を買って写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どこの地域産だった？見た目や味はどうだったか書いてみよう。",
      expectedCategories: ["veggie_food", "plant_nature"],
      pillar: "genetic",
      growthText: "都市エリア Lv+1（地産地消マルシェが開き、街に虫たちの笑顔が！）",
      resultText: "運ぶ時のCO2を減らし、温暖化を抑えることで虫が絶滅しにくくなる。",
      biodiversityBasis:
        "【根拠・効果】運ぶ時のCO2を減らす→地球温暖化が減る→虫が絶滅しにくくなる。さらに規格外・不揃い品を食べることで食品ロスも防げます。"
    },
    {
      id: "city-user-5",
      kind: "normal",
      area: "city",
      theme: "city_light",
      isFeatured: true,
      title: "窓に庇をつける",
      description: "窓に庇（ひさし）・日よけ・すだれ・サンシェードなどをつけて直射日光をさえぎっている様子を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな庇・日よけをつけた？部屋や窓まわりの体感気温はどう変わったかな？",
      expectedCategories: ["waste", "plant_nature"],
      photoHint: "窓の庇・日よけ・すだれ（または緑のカーテン）",
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（街の建物に涼しい日よけができ、冷房CO2がダウン！）",
      resultText: "体感気温が下がり、冷房の使用を減らして温暖化対策につながる。",
      biodiversityBasis:
        "【根拠・効果】体感気温が下がる。窓の外で強い日差しをさえぎることで、エアコンの電力を減らし都市のヒートアイランドや温暖化を抑えられます。"
    },
    {
      id: "city-user-6",
      kind: "normal",
      area: "city",
      theme: "city_native",
      isFeatured: true,
      title: "庭の土を掘り返してみる",
      description: "お庭や花壇・プランターの硬くなった土をスコップなどで掘り返して、ふかふかにした土の写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "土を掘り返してみてどうだった？水や空気の通り、見つけた虫なども書こう。",
      expectedCategories: ["plant_nature", "creature"],
      photoHint: "掘り返した庭や花壇・プランターの土や植物",
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（ふかふかの土に植物が根を張り、生き物が住みやすくなった！）",
      resultText: "土に空気と水が通りやすくなり、植物が生息しやすくなる。",
      biodiversityBasis:
        "【根拠・効果】植物が生息しやすくなる。土を耕して空気や水を通すことで植物の根が元気に育ち、街の緑と虫たちのすみかが増えます。"
    },
    {
      id: "city-user-7",
      kind: "normal",
      area: "city",
      theme: "city_localfood",
      isFeatured: true,
      title: "食材を「てまえどり」・使い切る",
      description: "お店で手前の商品（てまえどり）を選んだり、冷蔵庫の奥の賞味期限が近い食材や野菜の皮・茎まで工夫して作った料理を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな食材を使い切った？皮や茎をどんな料理に工夫したか書いてみよう。",
      expectedCategories: ["veggie_food", "waste", "pet_bottle"],
      photoHint: "てまえどりした食材や、皮・茎まで使った料理",
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（食品ロスが減り、ムダな生産・廃棄による環境負荷を削減！）",
      resultText: "冷蔵庫の奥にある賞味期限の近いものから使い、野菜の皮や茎も工夫して食べきることで食品ロスを減らせる",
      biodiversityBasis:
        "【根拠・効果】冷蔵庫の奥にある賞味期限の近いものから使い、野菜の皮や茎も工夫して食べきることで食品ロスを減らせる。"
    },
    {
      id: "city-user-8",
      kind: "normal",
      area: "city",
      theme: "city_ecomark",
      isFeatured: true,
      title: "自然由来の洗剤を利用する",
      description: "植物由来・石けん成分・無添加など、自然由来の洗剤や石けん（ボトルやパッケージ）を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな自然由来の洗剤を使った？水や生き物にやさしいポイントをメモしよう。",
      expectedCategories: ["waste", "pet_bottle"],
      photoHint: "自然由来の洗剤ボトルや石けんのパッケージ",
      pillar: "species",
      growthText: "都市エリア Lv+1（川と海へ流れる水がきれいになり、水辺の生き物が安心！）",
      resultText: "界面活性剤が分解されず、自然環境を汚染するのを防ぐ",
      biodiversityBasis:
        "【根拠・効果】界面活性剤が分解されず、自然環境を汚染するのを防ぐ。"
    },
    // 初期2問（都市）
    {
      id: "norm-city-1",
      kind: "normal",
      area: "city",
      theme: "city_localfood",
      title: "店で買った多様な野菜の写真を撮ろう",
      description: "スーパーや八百屋さんで買った色や形の違う野菜を写真にとり、気づいたことを書こう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "買った野菜の名前と産地・色・形の特徴を書いてみよう。",
      expectedCategories: ["veggie_food", "plant_nature"],
      pillar: "genetic",
      growthText: "都市エリア Lv+1（街路樹と緑のプランターが復活！）",
      resultText: "多様な品種を選び輸送CO2を抑えることで、農作物と昆虫の多様性が守られる。",
      biodiversityBasis:
        "【根拠・効果】地域の多様な野菜や不揃い品を選び続けることで、輸送CO2を減らして温暖化を抑え（虫が絶滅しにくくなり）、作物の遺伝的多様性も守られます。"
    },
    {
      id: "norm-city-2",
      kind: "normal",
      area: "city",
      theme: "city_native",
      title: "街の花や植え込みにくる虫・植物をとろう",
      description: "街の公園や道ばたの花壇・植え込みの写真をとり、どんな在来植物や虫がいたか書こう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな花や虫を見つけた？街のどこにあったか書こう。",
      expectedCategories: ["plant_nature", "creature"],
      pillar: "species",
      growthText: "都市エリア Lv+1（花と生き物があふれるエコタウンに発展！）",
      resultText: "街の中の小さな緑が生態系の立て直しの助けになる。",
      biodiversityBasis:
        "【根拠・効果】生態系の立て直しの助けになる。ビルの間に点在する緑地やベランダの植物は、昆虫や鳥が街を移動する「緑の飛び石」になります。"
    },

    // --- 都市・同根拠ミッション 20個（光害5 / 環境マーク5 / 在来種5 / 地産地消・不揃い品5） ---
    // 光害 (5)
    {
      id: "city-ext-1",
      kind: "normal",
      area: "city",
      theme: "city_light",
      title: "使わない部屋の明かりを消して外への光漏れを防ごう",
      description: "誰もいない部屋のスイッチを消した様子や、暗くなった部屋・廊下の写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どこを消した？光害と節電の両方にどう役立つか書こう。",
      expectedCategories: ["waste", "plant_nature"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（夜の街がやさしく落ち着き、夜の生き物が安心！）",
      resultText: "不要な明かりを消すことで光害を抑えられる。",
      biodiversityBasis:
        "【根拠・効果】光害を抑えられる。夜間の明かりを減らすことで、虫が明かりに迷い込むのを防ぎ、同時に発電によるCO2も減らせます。"
    },
    {
      id: "city-ext-2",
      kind: "normal",
      area: "city",
      theme: "city_light",
      title: "夜にベランダや玄関の明かりを消して様子を見よう",
      description: "ベランダ・勝手口・玄関の外灯を消して、夜に虫が集まりすぎない状態の写真・記録をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "明かりを消す前とあとで、虫の飛び方に違いはあったかな？",
      expectedCategories: ["waste", "creature", "plant_nature"],
      pillar: "species",
      growthText: "都市エリア Lv+1（夜の街を飛ぶ蛾やクワガタが迷わなくなった！）",
      resultText: "屋外の不要な光を消すことで光害を抑えられる。",
      biodiversityBasis:
        "【根拠・効果】光害を抑えられる。外の強い光は夜行性の昆虫を狂わせるため、必要なとき以外は消すことが大切です。"
    },
    {
      id: "city-ext-3",
      kind: "normal",
      area: "city",
      theme: "city_light",
      title: "寝る前に窓のブラインド・雨戸・遮光カーテンを確認しよう",
      description: "就寝前に窓まわりをしっかり閉じて、光が外に漏れないようにした写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "窓からの光漏れチェックをしてみた感想を書こう。",
      expectedCategories: ["waste", "plant_nature"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（街の夜空に天の川や星が見えはじめた！）",
      resultText: "部屋の光を外へ逃がさず光害を抑えられる。",
      biodiversityBasis:
        "【根拠・効果】光害を抑えられる。人もぐっすり眠れるうえ、夜の自然の暗さを守ることにつながります。"
    },
    {
      id: "city-ext-4",
      kind: "normal",
      area: "city",
      theme: "city_light",
      title: "日中はカーテンを開けて自然光を使い、夜だけ閉めよう",
      description: "昼間の太陽の光でお部屋を明るくして電気を消している様子を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "昼と夜でカーテンの使い方を変えるメリットを書こう。",
      expectedCategories: ["waste", "plant_nature"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（昼は太陽・夜は暗闇の自然なリズムが復活！）",
      resultText: "昼夜のメリハリをつけ、夜間の光害を抑えられる。",
      biodiversityBasis:
        "【根拠・効果】光害を抑えられる。昼は自然光で省エネし、夜はカーテンを閉めて光漏れを防ぐのが理想的なサイクルです。"
    },
    {
      id: "city-ext-5",
      kind: "normal",
      area: "city",
      theme: "city_light",
      title: "街の街灯や夜の光の使われ方を観察しよう",
      description: "夕方や夜に、下向きに光る工夫された街灯や光害対策がされた場所・夜空をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "光が上に漏れていないか、動物や虫への影響を考えて書こう。",
      expectedCategories: ["waste", "plant_nature", "creature"],
      pillar: "species",
      growthText: "都市エリア Lv+1（街のあちこちに動物にやさしい遮光街灯が設置！）",
      resultText: "光害の仕組みを知ることで、街全体の光害を抑える工夫に気づける。",
      biodiversityBasis:
        "【根拠・効果】光害を抑えられる。上空や横へ漏れる光を減らす街灯やカーテンは、鳥や昆虫の生活を守る助けになります。"
    },

    // 環境マーク (5)
    {
      id: "city-ext-6",
      kind: "normal",
      area: "city",
      theme: "city_ecomark",
      title: "エコマークつきの文房具・ノートを選ぼう",
      description: "学校や仕事で使うノート・ペン・ファイルなどで「エコマーク」がついているものを写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな文房具？再生紙などどんな工夫がされているか書こう。",
      expectedCategories: ["waste", "plant_nature"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（文房具屋さんにもエコマーク商品がずらり！）",
      resultText: "選ぶ人が増えることで、環境に配慮した商品がより販売される。",
      biodiversityBasis:
        "【根拠・効果】環境に配慮した商品がより販売される。身近な文房具から環境マークを選ぶと、お店やメーカーもエコ商品を増やしてくれます。"
    },
    {
      id: "city-ext-7",
      kind: "normal",
      area: "city",
      theme: "city_ecomark",
      title: "FSC認証マーク（森を守るマーク）の商品を探そう",
      description: "牛乳パック・ティッシュ・お菓子箱・割り箸などにあるFSCマークを見つけて写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どの商品のどこにFSCマークがあったか書いてみよう！",
      expectedCategories: ["waste", "veggie_food", "pet_bottle"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（森を壊さない紙製品が街の定番に！）",
      resultText: "環境に配慮した商品がより販売されることで、違法な森林伐採が減る。",
      biodiversityBasis:
        "【根拠・効果】環境に配慮した商品がより販売される。森を適切に管理して作られた木・紙製品を選ぶ応援行動です。"
    },
    {
      id: "city-ext-8",
      kind: "normal",
      area: "city",
      theme: "city_ecomark",
      title: "海のエコラベル（MSC / ASC認証）の食品を探そう",
      description: "スーパーの魚売り場や缶詰・冷凍食品などで、青い魚のマーク（MSC/ASC）を見つけてとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんなお魚・食品についていた？マークの特徴も書こう。",
      expectedCategories: ["veggie_food", "waste", "creature"],
      pillar: "species",
      growthText: "都市エリア Lv+1（海の生き物を守る水産物コーナーが充実！）",
      resultText: "環境に配慮した商品がより販売されるようになり、乱獲が減る。",
      biodiversityBasis:
        "【根拠・効果】環境に配慮した商品がより販売される。持続可能な漁業でとられた魚を選ぶことで、未来の海にも魚を残せます。"
    },
    {
      id: "city-ext-9",
      kind: "normal",
      area: "city",
      theme: "city_ecomark",
      title: "レインフォレスト・アライアンス認証（カエルマーク）を探そう",
      description: "チョコレート・コーヒー・お茶・バナナなどにある「カエルのマーク」を見つけて写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな食べ物についていた？熱帯林や働く人を守るマークだね！",
      expectedCategories: ["veggie_food", "waste"],
      pillar: "species",
      growthText: "都市エリア Lv+1（世界の森も守るフェアなお店が増えた！）",
      resultText: "環境に配慮した商品がより販売されることで、熱帯の生き物も守られる。",
      biodiversityBasis:
        "【根拠・効果】環境に配慮した商品がより販売される。環境と農家に配慮した製品を選ぶことが、世界の森林保全につながります。"
    },
    {
      id: "city-ext-10",
      kind: "normal",
      area: "city",
      theme: "city_ecomark",
      title: "カーボンフットプリントやバイオマスプラ・リサイクルマークを探そう",
      description: "洗剤や日用品・飲み物のパッケージについている環境マークを見つけて写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな環境配慮が書かれていたかパッケージを読んでメモしよう。",
      expectedCategories: ["waste", "pet_bottle", "veggie_food"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（街全体でエコラベル商品を選ぶ文化が根付いた！）",
      resultText: "環境に配慮した商品がより販売される社会へ前進する。",
      biodiversityBasis:
        "【根拠・効果】環境に配慮した商品がより販売される。商品の裏側やマークを見る習慣が市場を変えていきます。"
    },

    // 在来種植栽 (5)
    {
      id: "city-ext-11",
      kind: "normal",
      area: "city",
      theme: "city_native",
      title: "地域の在来植物（スミレ・キキョウ・シソなど）を調べよう",
      description: "自分の地域にもともとある在来種の花や草を見つけて（または園芸店で確認して）写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "調べた在来種の名前と、どんな特徴があったか書こう。",
      expectedCategories: ["plant_nature", "creature"],
      pillar: "species",
      growthText: "都市エリア Lv+1（地域の本来の緑が街に点々と芽生えた！）",
      resultText: "地域に合った植物を知り育てることで、生態系の立て直しの助けになる。",
      biodiversityBasis:
        "【根拠・効果】生態系の立て直しの助けになる。地域にもともとある植物を把握することが、在来生態系を再生するスタートです。"
    },
    {
      id: "city-ext-12",
      kind: "normal",
      area: "city",
      theme: "city_native",
      title: "ベランダや玄関先のプランターに地域の花の種・苗を植えよう",
      description: "地域に応じた在来種の苗や種を植えた鉢・プランターの様子を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "植えた植物の名前と、これからどんな虫が来てほしいか書こう。",
      expectedCategories: ["plant_nature"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（ベランダが虫たちの小さなオアシスに変身！）",
      resultText: "都市の住宅にも緑の拠点が増え、生態系の立て直しの助けになる。",
      biodiversityBasis:
        "【根拠・効果】生態系の立て直しの助けになる。ベランダ一鉢の在来種でも、チョウやハナバチの大切な中継地になります。"
    },
    {
      id: "city-ext-13",
      kind: "normal",
      area: "city",
      theme: "city_native",
      title: "ベランダや庭の在来植物に集まる虫を観察しよう",
      description: "育てている植物の近くに来たチョウ・ハチ・テントウムシなど（または葉の食痕）を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな虫が来ていた？花や葉をどう利用していたか書こう。",
      expectedCategories: ["creature", "plant_nature"],
      pillar: "species",
      growthText: "都市エリア Lv+1（都会の空に在来のチョウやハチが飛び交う！）",
      resultText: "在来植物が生き物のすみかとなり、生態系の立て直しの助けになる。",
      biodiversityBasis:
        "【根拠・効果】生態系の立て直しの助けになる。日本の昆虫の多くは昔から地域にある在来植物を食べて育つため、在来種の植栽が効果的です。"
    },
    {
      id: "city-ext-14",
      kind: "normal",
      area: "city",
      theme: "city_native",
      title: "在来の野草（タンポポやツユクサなど）と外来種を見分けよう",
      description: "街で見つけた在来の草花（ニホンタンポポやツユクサ・ヨモギなど）を写真にとって記録しよう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どこに生えていた？外来種との見分けポイントも書いてみよう。",
      expectedCategories: ["plant_nature"],
      pillar: "genetic",
      growthText: "都市エリア Lv+1（地域の在来植物を守る意識が街に広がった！）",
      resultText: "在来種を見分けて守ることが、生態系の立て直しの助けになる。",
      biodiversityBasis:
        "【根拠・効果】生態系の立て直しの助けになる。外来種に押されがちな地域の在来種を知り、育てて残すことが大切です。"
    },
    {
      id: "city-ext-15",
      kind: "normal",
      area: "city",
      theme: "city_native",
      title: "家のまわりに「虫や鳥が休める小さな緑コーナー」をつくろう",
      description: "在来の草花や低木、ハーブなどを寄せ植えしたスペースを写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな植物を組み合わせた？お世話を続ける工夫を書こう。",
      expectedCategories: ["plant_nature", "creature"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（建物のあいだをつなぐ緑のネットワークが完成！）",
      resultText: "小さな緑がつながり、生態系の立て直しの助けになる。",
      biodiversityBasis:
        "【根拠・効果】生態系の立て直しの助けになる。一軒一軒のベランダや庭に在来種が増えると、街全体が生き物のすみかになります。"
    },

    // 地産地消・不揃い品 (5)
    {
      id: "city-ext-16",
      kind: "normal",
      area: "city",
      theme: "city_localfood",
      title: "曲がったきゅうりや傷あり果実など「不揃い・訳あり品」を買おう",
      description: "形がちょっとユニークな不揃い野菜・訳あり果物を買って写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな形だった？味はふつうのものと同じくおいしかったかな？",
      expectedCategories: ["veggie_food", "plant_nature"],
      pillar: "genetic",
      growthText: "都市エリア Lv+1（もったいないが減り、畑の恵みをまるごと活用！）",
      resultText: "無駄な生産や運搬を減らしてCO2を削減し、地球温暖化と虫の絶滅を防ぐ。",
      biodiversityBasis:
        "【根拠・効果】運ぶ時のCO2を減らす→地球温暖化が減る→虫が絶滅しにくくなる。不揃い品を食べることで同じ面積の畑からより多く食料を得られます。"
    },
    {
      id: "city-ext-17",
      kind: "normal",
      area: "city",
      theme: "city_localfood",
      title: "直売所や地元産コーナーで「今日の地元野菜」を買おう",
      description: "都道府県や市町村の名前が入った地元産の野菜・お米・卵などを写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どのくらい近くで作られたもの？輸送距離の短さを考えてみよう。",
      expectedCategories: ["veggie_food", "plant_nature"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（トラック輸送のCO2が減り、街の空気がきれいに！）",
      resultText: "運ぶ時のCO2を減らし、地球温暖化を抑えて虫が絶滅しにくくなる。",
      biodiversityBasis:
        "【根拠・効果】運ぶ時のCO2を減らす→地球温暖化が減る→虫が絶滅しにくくなる。フードマイレージ（輸送距離）を下げる行動です。"
    },
    {
      id: "city-ext-18",
      kind: "normal",
      area: "city",
      theme: "city_localfood",
      title: "いまが「旬」の地元食材で一皿つくろう",
      description: "その季節に地元でたくさん採れる旬の野菜を使った料理を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "使った旬の食材の名前と、作ってみておいしかったところを書こう。",
      expectedCategories: ["veggie_food"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（ビニールハウスの暖房CO2も減り、虫たちが元気に！）",
      resultText: "旬の地産地消でエネルギーと輸送CO2を減らし、温暖化と虫の減少を防ぐ。",
      biodiversityBasis:
        "【根拠・効果】運ぶ時のCO2を減らす→地球温暖化が減る→虫が絶滅しにくくなる。旬の地元野菜は育てるときのエネルギーも少なくて済みます。"
    },
    {
      id: "city-ext-19",
      kind: "normal",
      area: "city",
      theme: "city_localfood",
      title: "地元産のお豆腐・パン・加工品を見つけて食べよう",
      description: "地元の牛乳・大豆・小麦など地域食材から作られた食べ物を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どの地域の原材料が使われていた？味や香りを書こう。",
      expectedCategories: ["veggie_food", "waste"],
      pillar: "ecosystem",
      growthText: "都市エリア Lv+1（地域の食の循環が強まり、温暖化ストップ！）",
      resultText: "運ぶ時のCO2を減らし、地球温暖化を抑えて虫が絶滅しにくくなる。",
      biodiversityBasis:
        "【根拠・効果】運ぶ時のCO2を減らす→地球温暖化が減る→虫が絶滅しにくくなる。遠くから飛行機や船で運ぶよりずっとエコです。"
    },
    {
      id: "city-ext-20",
      kind: "normal",
      area: "city",
      theme: "city_localfood",
      title: "徒歩や自転車でお買い物に行って地元の品を持ち帰ろう",
      description: "自転車のカゴやエコバッグに地元で買った食材を入れて持ち帰る写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "車を使わずお買い物してみて感じたことを書こう。",
      expectedCategories: ["veggie_food", "waste", "plant_nature"],
      pillar: "species",
      growthText: "都市エリア Lv+1（輸送CO2ゼロの買い物が広がり、街に昆虫が増加！）",
      resultText: "運ぶ時のCO2をさらに減らし、地球温暖化を抑えて虫が絶滅しにくくなる。",
      biodiversityBasis:
        "【根拠・効果】運ぶ時のCO2を減らす→地球温暖化が減る→虫が絶滅しにくくなる。家からお店までの移動もエコにしよう！"
    },

    // =======================================================================
    // ⛰️ 山・森林エリア（初期2 + 指定3 + 同根拠20 = 計25）
    // =======================================================================
    {
      id: "forest-user-1",
      kind: "normal",
      area: "mountain",
      theme: "forest_compost",
      isFeatured: true,
      title: "コンポスターに落ち葉や土を入れる。",
      description: "コンポスター（または堆肥箱・土づくりの鉢）に落ち葉や土を入れて、写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな落ち葉や土を入れた？どんな虫が喜ぶか想像して書こう。",
      expectedCategories: ["plant_nature", "creature", "waste"],
      pillar: "species",
      growthText: "山・森林エリア Lv+1（森に落ち葉コンポストができ、カブトムシ・クワガタが集合！）",
      resultText: "ふかふかの腐葉土ができ、クワガタやカブトムシ・多くの虫たちの寝床になる。",
      biodiversityBasis:
        "【根拠・効果】クワガタやカブトムシの寝床となる。もちろん他の虫のも。落ち葉と土が微生物に分解されると、幼虫が育つ豊かな腐葉土になります。"
    },
    {
      id: "forest-user-2",
      kind: "normal",
      area: "mountain",
      theme: "forest_volunteer",
      isFeatured: true,
      title: "ボランティアに参加する。（感想書く）",
      description: "地域の清掃・自然観察会・外来種駆除や森林の手入れなどのボランティア活動に参加して、感想を書こう。（写真は任意）",
      requiresPhoto: false,
      requiresNote: true,
      notePrompt: "どんな活動に参加した？やってみて気づいたことや感想を5文字以上でたっぷり書こう！",
      expectedCategories: ["plant_nature", "creature", "waste"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（外来種が減り、手入れされた明るい森が復活！）",
      resultText: "人の手による手入れと外来種駆除で、在来の木や生き物が生きやすい森に戻る。",
      biodiversityBasis:
        "【根拠・効果】ボランティア活動に参加して外来種の駆除、森林の手入れをする。放置された森に光が入り、多様な植物や鳥・虫が戻ってきます。"
    },
    {
      id: "forest-user-3",
      kind: "normal",
      area: "mountain",
      theme: "forest_organic",
      isFeatured: true,
      title: "無農薬の野菜を買う",
      description: "無農薬（または有機JAS）で育てられた野菜を買って写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どこで買ったどんな野菜？生き物へのやさしさについて書こう。",
      expectedCategories: ["veggie_food", "plant_nature"],
      pillar: "species",
      growthText: "山・森林エリア Lv+1（森のふもとに無農薬の里山畑が広がった！）",
      resultText: "無農薬を選ぶことで農薬を使った作物の需要・使用機会が減り、生物への害が減る。",
      biodiversityBasis:
        "【根拠・効果】無農薬を買うことで農薬を使った食べ物の価値（需要）を減らし、農薬を使う機会を減らして生物への害を減らす。"
    },
    {
      id: "forest-user-4",
      kind: "normal",
      area: "mountain",
      theme: "forest_organic",
      isFeatured: true,
      title: "害虫を食べてくれる虫を殺さない",
      description: "庭や畑・公園でアブラムシなどの害虫を食べてくれるてんとう虫やクモ、カマキリなど（またはそのいる植物）を見つけて、殺さずに観察した写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな益虫を見つけた？その虫がどんな害虫を食べてくれるか書いてみよう。",
      expectedCategories: ["creature", "plant_nature"],
      photoHint: "てんとう虫・クモなどの益虫（または虫がいる葉や花）",
      pillar: "species",
      growthText: "山・森林エリア Lv+1（てんとう虫やクモが畑を守り、害虫バランスが整った！）",
      resultText: "害虫を食べてくれるてんとう虫やクモを守るため、害虫の異常発生を減らせる。",
      biodiversityBasis:
        "【根拠・効果】害虫を食べてくれてる てんとう虫や蜘蛛が殺されたら害虫が増えちゃうからそれを減らすため。"
    },
    {
      id: "forest-user-5",
      kind: "normal",
      area: "mountain",
      theme: "forest_volunteer",
      isFeatured: true,
      title: "農業のボランティアに参加しよう！",
      description: "農作業や畑の手入れ・農業体験ボランティアに参加し、畑の風景や育てている作物・農具や畑の生き物などの写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな農業ボランティアをした？畑の環境や虫の住みやすさについて感想を書こう。",
      expectedCategories: ["plant_nature", "veggie_food", "creature", "waste"],
      photoHint: "畑の風景・育てている野菜・農具や軍手・畑で見つけた虫",
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（手入れされた豊かな畑に虫や生き物が住みやすくなった！）",
      resultText: "ボランティアして畑の環境が良くなり、虫が住みやすくなる。",
      biodiversityBasis:
        "【根拠・効果】ボランティアして畑の環境が良くなり虫が住みやすくなる。"
    },
    // 初期2問（山・森林）
    {
      id: "norm-mountain-1",
      kind: "normal",
      area: "mountain",
      theme: "forest_compost",
      title: "木・葉っぱ・どんぐりなど森の植物をとろう",
      description: "公園や近くの自然で、木や落ち葉、木の実の写真をとって観察記録を書こう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "落ち葉や木の様子はどうだった？虫のすみかになりそうかな？",
      expectedCategories: ["plant_nature", "creature"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（山の木々が芽吹き、きれいな川が流れはじめた！）",
      resultText: "森の落ち葉や根が保水力を高め、カブトムシやクワガタなど多くの虫を育てる。",
      biodiversityBasis:
        "【根拠・効果】落ち葉や森の木はクワガタやカブトムシ・他の虫の寝床になり、さらに落ち葉から生まれる栄養分が川を通って海の生き物も育てます。"
    },
    {
      id: "norm-mountain-2",
      kind: "normal",
      area: "mountain",
      theme: "forest_organic",
      title: "畑やプランターに行って写真をとり、育てている野菜を書こう",
      description: "畑・花壇・プランターを写真にとり、農薬に頼らず育てる工夫や野菜を記録しよう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな野菜・植物を育てている？土の色や虫・葉の様子も書こう。",
      expectedCategories: ["plant_nature", "veggie_food", "creature"],
      pillar: "species",
      growthText: "山・森林エリア Lv+1（鳥や生き物が集まる豊かな森と里山が完成！）",
      resultText: "健康な土と無農薬・減農薬の取り組みが、虫や鳥などの生物への害を減らす。",
      biodiversityBasis:
        "【根拠・効果】農薬を減らし無農薬を応援することで、土の微生物や虫・鳥たちへの害を減らし、食物網を強くできます。"
    },

    // --- 森林・同根拠ミッション 20個（コンポスト・虫の寝床 7個 / ボランティア・外来種駆除・森林手入れ 7個 / 無農薬野菜 6個） ---
    // コンポスト・虫の寝床 (7)
    {
      id: "forest-ext-1",
      kind: "normal",
      area: "mountain",
      theme: "forest_compost",
      title: "落ち葉を集めてコンポストや堆肥ボックスの材料にしよう",
      description: "庭や公園などで集めた枯れ葉・落ち葉を袋やコンポストに入れた写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな木の落ち葉だった？やわらかさや匂いも書いてみよう。",
      expectedCategories: ["plant_nature", "waste"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（森の土がふかふかになり、虫たちのベッドが完成！）",
      resultText: "落ち葉が腐葉土になり、クワガタやカブトムシ、他の虫の寝床となる。",
      biodiversityBasis:
        "【根拠・効果】クワガタやカブトムシの寝床となる。もちろん他の虫のも。落ち葉を燃やして捨てずに土に還すと、豊かな生態系が育ちます。"
    },
    {
      id: "forest-ext-2",
      kind: "normal",
      area: "mountain",
      theme: "forest_compost",
      title: "野菜くずや茶がらをコンポスターや土に混ぜてみよう",
      description: "料理で出た野菜の皮やヘタ・コーヒーかすなどをコンポストやプランターの土に混ぜた写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "何のくずを入れた？土の中で微生物が分解してくれるよ！",
      expectedCategories: ["veggie_food", "plant_nature", "waste"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（栄養たっぷりの堆肥が増え、土の生き物が活発に！）",
      resultText: "コンポストの土が育ち、クワガタやカブトムシ・他の虫たちのすみかになる。",
      biodiversityBasis:
        "【根拠・効果】クワガタやカブトムシの寝床となる。もちろん他の虫のも。生ごみを減らしつつ豊かな土を作れる一石二鳥の行動です。"
    },
    {
      id: "forest-ext-3",
      kind: "normal",
      area: "mountain",
      theme: "forest_compost",
      title: "落ち葉の下や湿った土にいる虫（ダンゴムシ等）を観察しよう",
      description: "落ち葉のかげやプランターの下をめくって、分解者の虫やふかふかの土を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな虫がいた？落ち葉が土に変わっていく様子を書こう。",
      expectedCategories: ["creature", "plant_nature"],
      pillar: "species",
      growthText: "山・森林エリア Lv+1（分解者の虫たちが森の栄養循環を支える！）",
      resultText: "落ち葉や土がたくさんの虫たちの大切な寝床・食べ物になっていると実感できる。",
      biodiversityBasis:
        "【根拠・効果】クワガタやカブトムシの寝床となる。もちろん他の虫のも。ダンゴムシやミミズも落ち葉を食べて豊かな土を作ります。"
    },
    {
      id: "forest-ext-4",
      kind: "normal",
      area: "mountain",
      theme: "forest_compost",
      title: "コンポストやプランターの土をスコップでかき混ぜて空気を入れよう",
      description: "土と落ち葉に空気を含ませて微生物の分解を助ける様子を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "混ぜてみて土の温度やにおいに変化はあったかな？",
      expectedCategories: ["plant_nature", "waste"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（発酵が進んだ最高の腐葉土ベッドができた！）",
      resultText: "空気を入れて良い腐葉土をつくることで、クワガタやカブトムシ・他の虫の寝床が整う。",
      biodiversityBasis:
        "【根拠・効果】クワガタやカブトムシの寝床となる。もちろん他の虫のも。適度な空気と水分で発酵が進み、良い堆肥になります。"
    },
    {
      id: "forest-ext-5",
      kind: "normal",
      area: "mountain",
      theme: "forest_compost",
      title: "クヌギやコナラなど「虫が集まる木」と落ち葉を探そう",
      description: "公園や里山でどんぐりのなる木（クヌギ・コナラなど）や根元の落ち葉だまりを写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな木だった？根元に落ち葉が積もっていたかな？",
      expectedCategories: ["plant_nature", "creature"],
      pillar: "species",
      growthText: "山・森林エリア Lv+1（森にクヌギ林が増え、カブトムシの楽園に！）",
      resultText: "木の根元の落ち葉がクワガタやカブトムシ・他の虫の寝床になることがわかる。",
      biodiversityBasis:
        "【根拠・効果】クワガタやカブトムシの寝床となる。もちろん他の虫のも。広葉樹の落ち葉だまりは森の昆虫のゆりかごです。"
    },
    {
      id: "forest-ext-6",
      kind: "normal",
      area: "mountain",
      theme: "forest_compost",
      title: "古いプランターの土に落ち葉・腐葉土を混ぜて再生しよう",
      description: "使い終わった土に落ち葉や腐葉土を混ぜて、ふかふかに生き返らせた写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "混ぜる前とあとで土のさわり心地はどう変わった？",
      expectedCategories: ["plant_nature"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（土の再生サイクルが山にも街にも定着！）",
      resultText: "捨てずに土を育てることで、多くの虫や微生物が住める寝床が増える。",
      biodiversityBasis:
        "【根拠・効果】クワガタやカブトムシの寝床となる。もちろん他の虫のも。ふかふかの土にはたくさんの生き物がすんでいます。"
    },
    {
      id: "forest-ext-7",
      kind: "normal",
      area: "mountain",
      theme: "forest_compost",
      title: "朽ち木や木の切り株・コケの上の小さな生態系を見つけよう",
      description: "森や公園で古くなった木や切り株、落ち葉が積もった自然のすみかを写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな生き物のすみかになっていた？観察したメモを書こう。",
      expectedCategories: ["plant_nature", "creature"],
      pillar: "species",
      growthText: "山・森林エリア Lv+1（森の倒木や落ち葉も命を育む宝物に！）",
      resultText: "倒木や落ち葉がクワガタ・カブトムシ・他の虫の大切な寝床になると学べる。",
      biodiversityBasis:
        "【根拠・効果】クワガタやカブトムシの寝床となる。もちろん他の虫のも。朽ち木や落ち葉を残すことが森の多様性を守ります。"
    },

    // ボランティア・外来種駆除・森林手入れ (7)
    {
      id: "forest-ext-8",
      kind: "normal",
      area: "mountain",
      theme: "forest_volunteer",
      title: "公園や近所の緑地の清掃活動・草むしりに参加しよう（感想書く）",
      description: "地域や学校の清掃ボランティア・花壇や公園の草取りに参加して感想を書こう。（写真は任意）",
      requiresPhoto: false,
      requiresNote: true,
      notePrompt: "どこを掃除・手入れした？やってみた感想や見つけた生き物を書こう。",
      expectedCategories: ["plant_nature", "waste", "creature"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（みんなの協力で森と公園の環境が整った！）",
      resultText: "ボランティア活動に参加し、外来種の抑制や緑地の手入れが進む。",
      biodiversityBasis:
        "【根拠・効果】ボランティア活動に参加して外来種の駆除、森林の手入れをする。地域の人の手が加わることで、在来の生き物が暮らしやすくなります。"
    },
    {
      id: "forest-ext-9",
      kind: "normal",
      area: "mountain",
      theme: "forest_volunteer",
      title: "地域の外来植物（セイタカアワダチソウ等）を調べて見つけよう",
      description: "どんな植物が地域の在来種を圧迫しているか調べ、見つけたら観察して記録しよう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "見つけた外来植物の名前と、在来種への影響について書いてみよう。",
      expectedCategories: ["plant_nature"],
      pillar: "species",
      growthText: "山・森林エリア Lv+1（外来種に気づく目が増え、在来の花々が守られた！）",
      resultText: "外来種を見分ける力が身につき、駆除ボランティアや森林の手入れにつながる。",
      biodiversityBasis:
        "【根拠・効果】ボランティア活動に参加して外来種の駆除、森林の手入れをする。まずは身近な外来種を知ることが保全の第一歩です。"
    },
    {
      id: "forest-ext-10",
      kind: "normal",
      area: "mountain",
      theme: "forest_volunteer",
      title: "自然観察会や環境保全イベントに参加しよう（感想書く）",
      description: "森のガイドツアー・里山体験・生き物調査などのイベントやボランティアに参加して感想を書こう。（写真は任意）",
      requiresPhoto: false,
      requiresNote: true,
      notePrompt: "イベントで学んだ森の手入れや外来種対策について感想を書こう！",
      expectedCategories: ["plant_nature", "creature"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（森を守る仲間が増え、里山が元気に！）",
      resultText: "活動への参加を通じて、外来種の駆除や森林の手入れの輪が広がる。",
      biodiversityBasis:
        "【根拠・効果】ボランティア活動に参加して外来種の駆除、森林の手入れをする。"
    },
    {
      id: "forest-ext-11",
      kind: "normal",
      area: "mountain",
      theme: "forest_volunteer",
      title: "お庭やプランターに生えた外来雑草を根から抜いて手入れしよう",
      description: "増えすぎた外来種の雑草を取り除き、育てたい植物に光が当たるように手入れした写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "抜いたあと、まわりの植物はどう見えるようになったかな？",
      expectedCategories: ["plant_nature"],
      pillar: "species",
      growthText: "山・森林エリア Lv+1（光が差し込む健康な森の地面が再現！）",
      resultText: "身近な場所から外来種を減らし、植物の手入れをする習慣が身につく。",
      biodiversityBasis:
        "【根拠・効果】ボランティア活動に参加して外来種の駆除、森林の手入れをする。"
    },
    {
      id: "forest-ext-12",
      kind: "normal",
      area: "mountain",
      theme: "forest_volunteer",
      title: "お近くの森林ボランティア団体や里山活動を調べて計画しよう（感想書く）",
      description: "自分の地域で行われている森林整備・外来種駆除のボランティアを調べて、参加したい活動や感想を書こう。（写真は任意）",
      requiresPhoto: false,
      requiresNote: true,
      notePrompt: "見つけた活動の名前や内容、参加してみたい理由を書こう！",
      expectedCategories: ["plant_nature", "waste"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（次の森づくりへの準備が整った！）",
      resultText: "地域の森林ボランティアを知ることで、実際の駆除や手入れ活動へ一歩踏み出せる。",
      biodiversityBasis:
        "【根拠・効果】ボランティア活動に参加して外来種の駆除、森林の手入れをする。"
    },
    {
      id: "forest-ext-13",
      kind: "normal",
      area: "mountain",
      theme: "forest_volunteer",
      title: "森や公園の木漏れ日（手入れされた明るい林）を観察しよう",
      description: "下草刈りや間伐で地面まで光が届いている森や公園の林を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "暗い森と明るい森で、足元の植物や虫にどんな違いがあるか書こう。",
      expectedCategories: ["plant_nature"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（太陽の当たる明るい雑木林に野花が咲いた！）",
      resultText: "森林の手入れによって木漏れ日が届き、森の生物多様性が高まることを学べる。",
      biodiversityBasis:
        "【根拠・効果】ボランティア活動に参加して外来種の駆除、森林の手入れをする。適度な手入れが森の健康を保ちます。"
    },
    {
      id: "forest-ext-14",
      kind: "normal",
      area: "mountain",
      theme: "forest_volunteer",
      title: "植樹イベントや木を育てる活動に参加・協力しよう（感想書く）",
      description: "苗木を植える体験や、緑の募金・森の整備活動に参加して感想を書こう。（写真は任意）",
      requiresPhoto: false,
      requiresNote: true,
      notePrompt: "どんな木や緑を増やす活動に参加した？感じたことを書こう。",
      expectedCategories: ["plant_nature"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（若い木々が育ち、未来の森が根づいた！）",
      resultText: "ボランティア活動に参加し、森の手入れと次世代の木々を育てられる。",
      biodiversityBasis:
        "【根拠・効果】ボランティア活動に参加して外来種の駆除、森林の手入れをする。"
    },

    // 無農薬野菜 (6)
    {
      id: "forest-ext-15",
      kind: "normal",
      area: "mountain",
      theme: "forest_organic",
      title: "「有機JASマーク」のついた野菜や果物を買おう",
      description: "原則として化学農薬を使わずに育てられた有機JASマーク付き食品を買って写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな有機野菜・果物を買った？マークを見つけた場所も書こう。",
      expectedCategories: ["veggie_food", "plant_nature"],
      pillar: "species",
      growthText: "山・森林エリア Lv+1（田んぼや畑にカエルやトンボが増えた！）",
      resultText: "無農薬・有機を選ぶことで農薬を使う機会を減らし、生物への害を減らせる。",
      biodiversityBasis:
        "【根拠・効果】無農薬を買うことで農薬を使った食べ物の価値（需要）を減らし、農薬を使う機会を減らして生物への害を減らす。"
    },
    {
      id: "forest-ext-16",
      kind: "normal",
      area: "mountain",
      theme: "forest_organic",
      title: "虫食いの跡がある無農薬・減農薬の葉物野菜を選ぼう",
      description: "虫も食べられるくらい安全な無農薬・減農薬の野菜を買って写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "農薬を減らすと畑の虫や鳥はどうなるか書いてみよう。",
      expectedCategories: ["veggie_food", "plant_nature", "creature"],
      pillar: "species",
      growthText: "山・森林エリア Lv+1（畑と森をつなぐ食物連鎖が元気に回復！）",
      resultText: "農薬を使わない野菜を応援することで農薬の使用機会が減り、生物の害が減る。",
      biodiversityBasis:
        "【根拠・効果】無農薬を買うことで農薬を使った食べ物の価値（需要）を減らし、農薬を使う機会を減らして生物への害を減らす。"
    },
    {
      id: "forest-ext-17",
      kind: "normal",
      area: "mountain",
      theme: "forest_organic",
      title: "無農薬・自然栽培のお米や大豆製品を買ってみよう",
      description: "田んぼの生き物にやさしい無農薬・特別栽培のお米・味噌・豆腐などを写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "田んぼにはどんな生き物（ドジョウ・カエル・トンボ等）がいるかな？",
      expectedCategories: ["veggie_food", "waste"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（里山の水田にヤゴやホタルが戻ってきた！）",
      resultText: "無農薬のお米などを選ぶことで農薬の使用機会を減らし、水辺の生物への害を減らす。",
      biodiversityBasis:
        "【根拠・効果】無農薬を買うことで農薬を使った食べ物の価値（需要）を減らし、農薬を使う機会を減らして生物への害を減らす。"
    },
    {
      id: "forest-ext-18",
      kind: "normal",
      area: "mountain",
      theme: "forest_organic",
      title: "おうちで農薬を使わずに野菜やハーブを育てて収穫しよう",
      description: "プランターや鉢で農薬を使わず育てたミニトマト・シソ・バジルなどを写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "農薬なしで育ててみてどんな工夫（手で虫をとる等）をした？",
      expectedCategories: ["plant_nature", "veggie_food"],
      pillar: "genetic",
      growthText: "山・森林エリア Lv+1（農薬ゼロの家庭菜園が広がった！）",
      resultText: "自分で無農薬栽培を体験し、農薬を使う機会を減らして生き物を守れる。",
      biodiversityBasis:
        "【根拠・効果】無農薬を買う・育てることで農薬を使った食べ物の需要を減らし、農薬を使う機会を減らして生物への害を減らす。"
    },
    {
      id: "forest-ext-19",
      kind: "normal",
      area: "mountain",
      theme: "forest_organic",
      title: "無農薬のフルーツや乾燥野菜・お茶を選んでみよう",
      description: "無農薬・有機栽培のお茶っ葉・みかん・りんごなどを買って写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな飲み物・果物だった？安全な恵みを味わった感想を書こう。",
      expectedCategories: ["veggie_food", "plant_nature"],
      pillar: "species",
      growthText: "山・森林エリア Lv+1（森の果樹園にミツバチや小鳥が集まる！）",
      resultText: "無農薬の果物やお茶を選ぶことで農薬を減らし、ミツバチや鳥への害を減らせる。",
      biodiversityBasis:
        "【根拠・効果】無農薬を買うことで農薬を使った食べ物の価値（需要）を減らし、農薬を使う機会を減らして生物への害を減らす。"
    },
    {
      id: "forest-ext-20",
      kind: "normal",
      area: "mountain",
      theme: "forest_organic",
      title: "地元の自然食品店・直売所の無農薬コーナーをチェックしよう",
      description: "無農薬野菜を扱う売り場や買った無農薬野菜セットを写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "無農薬野菜を売っているお店・コーナーを見つけて感じたことを書こう。",
      expectedCategories: ["veggie_food", "plant_nature"],
      pillar: "ecosystem",
      growthText: "山・森林エリア Lv+1（森のふもとの無農薬ファームが大盛況！）",
      resultText: "無農薬を買う人が増えるほど農薬を使う機会が減り、多くの生物への害が減る。",
      biodiversityBasis:
        "【根拠・効果】無農薬を買うことで農薬を使った食べ物の価値（需要）を減らし、農薬を使う機会を減らして生物への害を減らす。"
    }
  ];

  // エリアごとのノーマルミッション数から maxLevel を自動算出
  const areaMissionCounts = { mountain: 0, city: 0, sea: 0 };
  NORMAL_MISSIONS.forEach((m) => {
    if (areaMissionCounts[m.area] !== undefined) {
      areaMissionCounts[m.area] += 1;
    }
  });

  // 島の3つのエリア（最初はどれも荒廃状態）
  const AREAS = {
    mountain: {
      id: "mountain",
      name: "山・森林エリア",
      emoji: "⛰️",
      short: "山・森林",
      devastedDesc: "木が伐採され、外来種や乾いた土におおわれた荒れた山と森です。",
      maxLevel: areaMissionCounts.mountain
    },
    city: {
      id: "city",
      name: "都市エリア",
      emoji: "🏙️",
      short: "都市",
      devastedDesc: "コンクリートと光害・排気ガスにおおわれ、生き物も減った街です。",
      maxLevel: areaMissionCounts.city
    },
    sea: {
      id: "sea",
      name: "海エリア",
      emoji: "🌊",
      short: "海",
      devastedDesc: "流れ着いたプラスチックごみと酸性化で、貝・サンゴや魚が減った海です。",
      maxLevel: areaMissionCounts.sea
    }
  };

  const PILLAR_META = {
    species: { label: "🦋 種の多様性" },
    genetic: { label: "🍅 個性（遺伝子）の多様性" },
    ecosystem: { label: "🌳 生態系の多様性" }
  };

  // =========================================================================
  // デイリーミッション（30問：各エリア10問ずつ・毎日各エリア2問ずつローテーション）
  // =========================================================================
  const DAILY_MISSION_POOL = [
    // --- 🏙️ 都市デイリー（10問） ---
    {
      id: "daily-city-a",
      kind: "daily",
      area: "city",
      theme: "city_localfood",
      title: "【日替わり】地元産の野菜・不揃い食材を見つけよう",
      description: "おうちやお店で、自分の住む地域で作られた野菜や不揃い品を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どこの地域で作られていた？食材の名前も書こう。",
      expectedCategories: ["veggie_food", "plant_nature"],
      coins: 35,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】運ぶ時のCO2を減らす→地球温暖化が減る→虫が絶滅しにくくなる。さらに地域の農地や里山も守られます。"
    },
    {
      id: "daily-city-b",
      kind: "daily",
      area: "city",
      theme: "city_native",
      title: "【日替わり】地域の草花・ベランダの在来種を観察しよう",
      description: "ベランダの植物や、道ばた・公園に咲く地域の草花を1つ写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな場所に生えていた？花の色や虫が来ていたか書いてみよう。",
      expectedCategories: ["plant_nature", "creature"],
      coins: 35,
      pillar: "species",
      biodiversityBasis:
        "【根拠・効果】生態系の立て直しの助けになる。地域の植物を育て・守ることで、街の昆虫に花粉や蜜を届けられます。"
    },
    {
      id: "daily-city-c",
      kind: "daily",
      area: "city",
      theme: "city_light",
      title: "【日替わり】夕方・夜にカーテンを閉めて光害対策をしよう",
      description: "お部屋の明かりが外へ漏れないようにカーテンを閉めた写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "何時ごろ閉めた？光害を減らすことで守られる生き物を書こう。",
      expectedCategories: ["waste", "plant_nature"],
      coins: 30,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】光害を抑えられる。夜の街から漏れる光を減らし、夜行性の虫や鳥が迷わない環境を守ります。"
    },
    {
      id: "daily-city-d",
      kind: "daily",
      area: "city",
      theme: "city_ecomark",
      title: "【日替わり】今日使う「環境マークつき商品」を1つ見つけよう",
      description: "エコマーク・FSC・MSCなど環境に配慮したマークのある商品を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな商品についていた？マークが何を意味するか書いてみよう。",
      expectedCategories: ["waste", "veggie_food", "pet_bottle"],
      coins: 40,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】環境に配慮した商品がより販売される。日々の選択でお店や企業のエコな取り組みを応援しよう！"
    },
    {
      id: "daily-city-e",
      kind: "daily",
      area: "city",
      theme: "city_light",
      title: "【日替わり】使わない電気をオフ！節電＆光害カット",
      description: "昼間の自然光活用や、使っていない部屋の照明スイッチを消した写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どこを消した？節電でCO2も光害も減らせるよ！",
      expectedCategories: ["waste", "plant_nature"],
      coins: 30,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】光害を抑えられる。不要な照明を消せば、電気を作るためのCO2排出も減らせて一石二鳥です。"
    },
    {
      id: "daily-city-f",
      kind: "daily",
      area: "city",
      theme: "city_native",
      title: "【日替わり】プランターや花壇の雑草・外来草を抜いて整えよう",
      description: "ベランダや玄関先の鉢を整え、地域の植物が育ちやすくした写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんなお手入れをした？育てている植物の様子も書こう。",
      expectedCategories: ["plant_nature"],
      coins: 35,
      pillar: "species",
      biodiversityBasis:
        "【根拠・効果】生態系の立て直しの助けになる。身近な緑を手入れすることで在来植物が元気に育ちます。"
    },
    {
      id: "daily-city-g",
      kind: "daily",
      area: "city",
      theme: "city_localfood",
      title: "【日替わり】形が不揃い・旬の野菜をおいしく食べよう",
      description: "今日のおうちごはんに使った旬の野菜や、ちょっと不揃いな食材を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな食材を食べた？旬や地元産ならではの良さを書こう。",
      expectedCategories: ["veggie_food"],
      coins: 35,
      pillar: "genetic",
      biodiversityBasis:
        "【根拠・効果】運ぶ時のCO2を減らす→地球温暖化が減る→虫が絶滅しにくくなる。不揃い品を残さず食べよう！"
    },
    {
      id: "daily-city-h",
      kind: "daily",
      area: "city",
      theme: "city_ecomark",
      title: "【日替わり】再生紙・詰め替えマークの日用品をチェックしよう",
      description: "おうちにあるリサイクルマークやエコマーク付きの箱・容器を1つ写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんなマークがあった？次に買うときも意識したいことを書こう。",
      expectedCategories: ["waste", "pet_bottle"],
      coins: 30,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】環境に配慮した商品がより販売される。再生材や詰め替え品を選ぶことが森林や資源を守ります。"
    },
    {
      id: "daily-city-i",
      kind: "daily",
      area: "city",
      theme: "city_localfood",
      title: "【日替わり】徒歩・自転車での移動エコ記録をとろう",
      description: "車を使わず歩いて・自転車でお出かけしたときに見つけた街の緑や風景をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どこへ行った？歩くと見えてくる街の自然を書いてみよう。",
      expectedCategories: ["plant_nature", "creature", "waste"],
      coins: 35,
      pillar: "species",
      biodiversityBasis:
        "【根拠・効果】運ぶ時や移動のCO2を減らす→地球温暖化が減る→虫が絶滅しにくくなる。"
    },
    {
      id: "daily-city-j",
      kind: "daily",
      area: "city",
      theme: "city_native",
      title: "【日替わり】街の中で見つけた小さな虫・鳥を写真にとろう",
      description: "ベランダや街路樹・公園の草花にやってきた生き物を1匹観察しよう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな生き物？街のどんな植物の近くにいたか書こう。",
      expectedCategories: ["creature", "plant_nature"],
      coins: 40,
      pillar: "species",
      biodiversityBasis:
        "【根拠・効果】生態系の立て直しの助けになる。街に在来植物が増えると、虫や鳥の姿をたくさん見られるようになります。"
    },

    // --- 🌊 海デイリー（10問） ---
    {
      id: "daily-sea-a",
      kind: "daily",
      area: "sea",
      theme: "sea_plastic",
      title: "【日替わり】ペットボトルを丸めてラベルをはがそう",
      description: "今日飲んだペットボトルのラベルとキャップを外し、小さくつぶして写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "プラスチックが海の生き物に与える影響も思い出しながら書こう。",
      expectedCategories: ["pet_bottle", "waste"],
      coins: 35,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。\n【結果】ペットボトルを再資源化しやすくし、量を増やす。"
    },
    {
      id: "daily-sea-b",
      kind: "daily",
      area: "sea",
      theme: "sea_plastic",
      title: "【日替わり】今日のプラスチックごみを正しく分別しよう",
      description: "今日出たプラスチック包装・容器をきれいに分けて資源ごみに出す準備写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "何を分別した？再資源化されると何に生まれ変わるか想像してみよう。",
      expectedCategories: ["waste", "pet_bottle"],
      coins: 35,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。\n【結果】プラスチックを分別することで適切に再資源化される量が増える。"
    },
    {
      id: "daily-sea-c",
      kind: "daily",
      area: "sea",
      theme: "sea_acidification",
      title: "【日替わり】持っている植物に水やりをして成長を見守ろう",
      description: "おうちの観葉植物やベランダの鉢植えに今日のお水やりをして写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "今日の植物の元気さはどう？CO2を吸収して海を守っているよ。",
      expectedCategories: ["plant_nature", "veggie_food"],
      coins: 35,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴなど石灰質の殻や骨格をつくる生き物の成長に影響が出ている。\n【結果】植物を育てることでCO2削減と植物への関心が増える。"
    },
    {
      id: "daily-sea-d",
      kind: "daily",
      area: "sea",
      theme: "sea_plastic",
      title: "【日替わり】ゴミをまとめて自分から捨てにいこう",
      description: "部屋やカバン・机のまわりのゴミをまとめてゴミ箱へ捨てにいった写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんなゴミがたまっていた？自分から捨てる習慣を続けよう！",
      expectedCategories: ["waste", "pet_bottle"],
      coins: 30,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】プラスチックなどの海洋生物が誤って飲み込んでしまう物などを自分から捨てる習慣をつける。\n【結果】環境汚染の問題に気づくことができる。"
    },
    {
      id: "daily-sea-e",
      kind: "daily",
      area: "sea",
      theme: "sea_plastic",
      title: "【日替わり】マイボトル・マイバッグでお出かけしよう",
      description: "使い捨てペットボトルやレジ袋を減らすためのマイボトル・エコバッグをとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "今日使い捨てプラスチックを何個減らせたかな？",
      expectedCategories: ["pet_bottle", "waste"],
      coins: 35,
      pillar: "species",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。まずはごみを増やさない工夫が大切です。"
    },
    {
      id: "daily-sea-f",
      kind: "daily",
      area: "sea",
      theme: "sea_acidification",
      title: "【日替わり】身近な川・池・海や水まわりのエコを確認しよう",
      description: "排水口ネットや川・水辺の様子を写真にとり、水を汚さない工夫を考えよう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "お皿の油を拭いてから洗うなど、今日できる水質ケアを書こう。",
      expectedCategories: ["plant_nature", "waste", "creature"],
      coins: 35,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】貝やサンゴ、海の小魚が暮らしやすいきれいな海水を守るため、川や排水をきれいに保つことも大切です。"
    },
    {
      id: "daily-sea-g",
      kind: "daily",
      area: "sea",
      theme: "sea_acidification",
      title: "【日替わり】食べ残しゼロ！完食したお皿をとろう",
      description: "魚や海藻・野菜など、今日の食事を残さずきれいに食べた写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "今日おいしく食べた食材はなに？感謝の一言も書いてみよう。",
      expectedCategories: ["veggie_food"],
      coins: 30,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】食品ロスを減らすと、生産や輸送で出るCO2（海水酸性化の原因）や過剰漁獲を大きく減らせます。"
    },
    {
      id: "daily-sea-h",
      kind: "daily",
      area: "sea",
      theme: "sea_plastic",
      title: "【日替わり】洗って乾かしたプラ容器・トレイを資源に出そう",
      description: "お惣菜やお肉のプラトレイをきれいに洗ってリサイクル用にまとめた写真をとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "汚れを落として出すとどんな良いことがあるか書いてみよう。",
      expectedCategories: ["waste", "pet_bottle"],
      coins: 35,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】プラスチックを海洋生物が誤って飲み込んでしまうことがあるから。きれいに分別すると再資源化率が上がります。"
    },
    {
      id: "daily-sea-i",
      kind: "daily",
      area: "sea",
      theme: "sea_acidification",
      title: "【日替わり】海のめぐみ（魚・貝・海藻）を観察・記録しよう",
      description: "食卓にのぼった魚・貝・わかめ・海苔などを写真にとって、海の豊かさを学ぼう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どこの海でとれたもの？海藻や貝を守る大切さも書こう。",
      expectedCategories: ["veggie_food", "creature"],
      coins: 40,
      pillar: "species",
      biodiversityBasis:
        "【根拠・効果】海水の酸性化は貝やサンゴの骨格に影響します。海の恵みに感謝し、CO2削減の意識を高めよう。"
    },
    {
      id: "daily-sea-j",
      kind: "daily",
      area: "sea",
      theme: "sea_acidification",
      title: "【日替わり】今日の植物の日当たり・風通しチェックをしよう",
      description: "自分が育てている植物の葉や土を観察して、元気よくCO2を吸えるようにお世話しよう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "植物のどこが一番元気だった？次の水やり予定も書こう。",
      expectedCategories: ["plant_nature", "veggie_food"],
      coins: 30,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】二酸化炭素の吸収によって海水の酸性化が進み、貝やサンゴの成長に影響が出ています。植物への関心を育てよう。"
    },

    // --- ⛰️ 山・森林デイリー（10問） ---
    {
      id: "daily-mountain-a",
      kind: "daily",
      area: "mountain",
      theme: "forest_compost",
      title: "【日替わり】コンポスターに落ち葉や土・生ごみを入れよう",
      description: "落ち葉・土・野菜くずをコンポスターや堆肥鉢に入れて、土づくりの様子を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "何を入れた？クワガタやカブトムシ・土の虫にどう役立つか書こう。",
      expectedCategories: ["plant_nature", "veggie_food", "waste"],
      coins: 40,
      pillar: "species",
      biodiversityBasis:
        "【根拠・効果】クワガタやカブトムシの寝床となる。もちろん他の虫のも。落ち葉が豊かな森の土をつくります。"
    },
    {
      id: "daily-mountain-b",
      kind: "daily",
      area: "mountain",
      theme: "forest_organic",
      title: "【日替わり】無農薬・有機の野菜や食材を選ぼう",
      description: "無農薬・有機JASの野菜や果物、または家庭菜園の無農薬野菜を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな食材？農薬を減らすことで守られる生き物を書いてみよう。",
      expectedCategories: ["veggie_food", "plant_nature"],
      coins: 40,
      pillar: "species",
      biodiversityBasis:
        "【根拠・効果】無農薬を買うことで農薬を使った食べ物の価値（需要）を減らし、農薬を使う機会を減らして生物への害を減らす。"
    },
    {
      id: "daily-mountain-c",
      kind: "daily",
      area: "mountain",
      theme: "forest_volunteer",
      title: "【日替わり】身近な緑の手入れ・草取り・ごみ拾いをしよう（感想書く）",
      description: "庭・公園・通学路の手入れや清掃・外来植物チェックなどをして感想を書こう。（写真は任意）",
      requiresPhoto: false,
      requiresNote: true,
      notePrompt: "どんなお手入れや発見があった？感想を5文字以上で書いてみよう！",
      expectedCategories: ["plant_nature", "waste", "creature"],
      coins: 35,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】ボランティア活動に参加して外来種の駆除、森林の手入れをする。小さな一歩が豊かな森を育てます。"
    },
    {
      id: "daily-mountain-d",
      kind: "daily",
      area: "mountain",
      theme: "forest_compost",
      title: "【日替わり】落ち葉や枯れ枝・木の実を見つけて観察しよう",
      description: "公園や並木道で落ち葉や木の実、朽ち木などを見つけて写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "何の葉っぱだった？虫がかくれられそうな場所も探してみよう。",
      expectedCategories: ["plant_nature"],
      coins: 30,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】クワガタやカブトムシの寝床となる。もちろん他の虫のも。落ち葉は冬の間の虫たちの暖かいお布団にもなります。"
    },
    {
      id: "daily-mountain-e",
      kind: "daily",
      area: "mountain",
      theme: "forest_compost",
      title: "【日替わり】土の中の生き物（虫やミミズ）を1匹見つけよう",
      description: "落ち葉の下や花壇のすみ・外で見つけた虫や生き物を写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな生き物が何をしていたか観察して書いてみよう！",
      expectedCategories: ["creature", "plant_nature"],
      coins: 40,
      pillar: "species",
      biodiversityBasis:
        "【根拠・効果】クワガタやカブトムシの寝床となる。もちろん他の虫のも。土や落ち葉にすむ虫たちを観察して記録しよう。"
    },
    {
      id: "daily-mountain-f",
      kind: "daily",
      area: "mountain",
      theme: "forest_volunteer",
      title: "【日替わり】在来種と外来種の植物を1つ調べて記録しよう",
      description: "外で見つけた草花や木を写真にとり、在来種か外来種か調べて書いてみよう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "名前と、在来種・外来種のどちらだったかメモしよう。",
      expectedCategories: ["plant_nature"],
      coins: 35,
      pillar: "species",
      biodiversityBasis:
        "【根拠・効果】ボランティア活動に参加して外来種の駆除、森林の手入れをするための大切な知識が身につきます。"
    },
    {
      id: "daily-mountain-g",
      kind: "daily",
      area: "mountain",
      theme: "forest_organic",
      title: "【日替わり】虫にやさしい「減農薬・特別栽培」の商品を探そう",
      description: "お店や直売所で減農薬・無農薬・有機のシールや表示を見つけて写真にとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どんな表示があった？生物への害が減る仕組みを思い出そう。",
      expectedCategories: ["veggie_food", "waste"],
      coins: 35,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】無農薬を買うことで農薬を使った食べ物の需要を減らし、農薬を使う機会を減らして生物への害を減らす。"
    },
    {
      id: "daily-mountain-h",
      kind: "daily",
      area: "mountain",
      theme: "forest_compost",
      title: "【日替わり】今日の空と木々の緑を写真におさめよう",
      description: "見上げた空と公園・山・街の木々の緑を写真にとって、森の恵みに思いをはせよう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "今日の天気や木の葉の色・様子を書いてみよう。",
      expectedCategories: ["plant_nature"],
      coins: 30,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】森の木々が落ち葉を生み、クワガタやカブトムシなど多くの虫たちの寝床と豊かな土を作ります。"
    },
    {
      id: "daily-mountain-i",
      kind: "daily",
      area: "mountain",
      theme: "forest_organic",
      title: "【日替わり】同じ野菜や葉っぱの「個性（違い）」を見つけよう",
      description: "色の違うミニトマトやピーマン、形の違う落ち葉2枚などを並べてとろう。",
      requiresPhoto: true,
      requiresNote: true,
      notePrompt: "どこが同じで、どこが違っていたかな？",
      expectedCategories: ["veggie_food", "plant_nature"],
      coins: 35,
      pillar: "genetic",
      biodiversityBasis:
        "【根拠・効果】農薬に頼りすぎない多様な自然の中では、個性ゆたかな植物や生き物がそれぞれの力で生きられます。"
    },
    {
      id: "daily-mountain-j",
      kind: "daily",
      area: "mountain",
      theme: "forest_volunteer",
      title: "【日替わり】森のボランティアや保全活動を1つ応援・調べてみよう（感想書く）",
      description: "環境ボランティアや自然公園のルール・取り組みについて学んだ感想を書こう。（写真は任意）",
      requiresPhoto: false,
      requiresNote: true,
      notePrompt: "どんな活動やルールを知った？自分の感想を書こう！",
      expectedCategories: ["plant_nature", "creature", "waste"],
      coins: 35,
      pillar: "ecosystem",
      biodiversityBasis:
        "【根拠・効果】ボランティア活動に参加して外来種の駆除、森林の手入れをすることで、美しい山と森を未来へつなげます。"
    }
  ];

  // =========================================================================
  // お店（デイリーミッションで集めたコインで交換）
  // =========================================================================
  const SHOP_ITEMS = [
    // 🎨 島カスタマイズアイテム（上空マップに飾れる・ON/OFF可）
    {
      id: "custom_flowers",
      category: "custom",
      name: "在来種の花いっぱいパーク",
      emoji: "🌸",
      cost: 30,
      description: "都市と山のあいだに、蝶が集まるカラフルな地域在来種の花畑をつくります。",
      effectText: "地図カスタマイズ：花畑をマップに設置"
    },
    {
      id: "custom_pier",
      category: "custom",
      name: "海の観察さんばし＆カモメ",
      emoji: "⛵",
      cost: 40,
      description: "海エリアに海の中をのぞける木製のさんばしとカモメを追加します。",
      effectText: "地図カスタマイズ：海エリアにさんばしを設置"
    },
    {
      id: "custom_coral",
      category: "custom",
      name: "サンゴ礁＆貝の保護ゾーン",
      emoji: "🪸",
      cost: 45,
      description: "海エリアに色鮮やかなサンゴ礁と貝類を守る浅瀬保護ゾーンをつくります。",
      effectText: "地図カスタマイズ：海エリアにサンゴ礁＆貝を設置"
    },
    {
      id: "custom_recycling",
      category: "custom",
      name: "ビーチ・プラ分別ステーション",
      emoji: "♻️",
      cost: 40,
      description: "海岸にペットボトルやプラスチックをきれいに分別できるエコ回収所を建てます。",
      effectText: "地図カスタマイズ：海岸に分別ステーションを設置"
    },
    {
      id: "custom_nightsky",
      category: "custom",
      name: "遮光カーテン＆ほたるの夜辺",
      emoji: "🦉",
      cost: 45,
      description: "都市の光害を抑えた静かな夜辺に、ほたるとフクロウが休む木々を飾ります。",
      effectText: "地図カスタマイズ：都市エリアに光害対策スポットを設置"
    },
    {
      id: "custom_veranda",
      category: "custom",
      name: "在来種ベランダガーデン",
      emoji: "🪴",
      cost: 50,
      description: "都市の建物のベランダを地域の在来植物でいっぱいにして虫を呼びます。",
      effectText: "地図カスタマイズ：都市の屋根・ベランダを在来種で緑化"
    },
    {
      id: "custom_windmill",
      category: "custom",
      name: "クリーン風力発電風車",
      emoji: "🌬️",
      cost: 50,
      description: "丘の上に二酸化炭素を出さないエコな風車を設置します（海水酸性化対策）。",
      effectText: "地図カスタマイズ：丘にエコ風車を設置"
    },
    {
      id: "custom_compost",
      category: "custom",
      name: "森のコンポスト＆カブトムシの木",
      emoji: "🪲",
      cost: 55,
      description: "山・森林エリアに落ち葉コンポスターとクワガタ・カブトムシが集まるクヌギを植えます。",
      effectText: "地図カスタマイズ：森にコンポスト＆カブトムシの木を設置"
    },
    {
      id: "custom_organicfarm",
      category: "custom",
      name: "里山の無農薬ファーム",
      emoji: "🥬",
      cost: 55,
      description: "山のふもとに農薬を使わない安全な畑をつくり、カエルやトンボを呼びます。",
      effectText: "地図カスタマイズ：山のふもとに無農薬ファームを設置"
    },
    {
      id: "custom_observatory",
      category: "custom",
      name: "山の野鳥かんさつ展望台",
      emoji: "🔭",
      cost: 60,
      description: "山エリアに森の生き物を静かに観察できる木の展望台を建てます。",
      effectText: "地図カスタマイズ：山エリアに展望台を設置"
    },
    {
      id: "custom_marche",
      category: "custom",
      name: "地産地消＆ふぞろいマルシェ",
      emoji: "🏪",
      cost: 70,
      description: "都市エリアに地元野菜と不揃い品・環境マーク商品がならぶマルシェを開きます。",
      effectText: "地図カスタマイズ：都市エリアにマルシェを設置"
    },

    // 🛡️ 自然を安定化させるアイテム（荒廃・災害対策）
    {
      id: "stab_soil",
      category: "stabilize",
      name: "微生物・ミミズ土壌ブースター",
      emoji: "🪱",
      cost: 45,
      stabilizeKind: "slow_decay",
      description: "コンポストの力で土の生態系を強くし、2週間以上放置したときの荒廃スピードを35%おさえます。",
      effectText: "安定化効果（常時）：荒廃の進行スピード 35%軽減"
    },
    {
      id: "stab_barrier",
      category: "stabilize",
      name: "防災・防潮ミックス林シールド",
      emoji: "🌲",
      cost: 65,
      stabilizeKind: "disaster_shield",
      description: "多様な根を張る林をつくり、1ヶ月放置時の災害を1回自動で防ぎます（消費型・再購入可）。",
      effectText: "安定化効果（1回）：放置による災害ダメージを1回ガード"
    },
    {
      id: "stab_purifier",
      category: "stabilize",
      name: "森と海の自然リフレッシュキット",
      emoji: "💧",
      cost: 55,
      stabilizeKind: "instant_heal",
      description: "荒れ始めた島の自然を緊急ケアし、放置日数を20日分回復（減算）します。",
      effectText: "即時回復：放置日数を -20日 回復して荒廃・災害を遠ざける"
    }
  ];

  // 指定日のデイリーミッション（各エリア2つずつ計6問）を日付ベースで決定
  function getDailyMissionsForDay(dayKey) {
    const parts = dayKey.split("-").map(Number);
    const seed = parts[0] * 372 + parts[1] * 31 + parts[2];

    const byArea = { city: [], sea: [], mountain: [] };
    DAILY_MISSION_POOL.forEach((m) => {
      if (byArea[m.area]) byArea[m.area].push(m);
    });

    const result = [];
    ["city", "sea", "mountain"].forEach((areaId, idx) => {
      const list = byArea[areaId];
      if (list.length === 0) return;
      const firstIdx = (seed + idx * 3) % list.length;
      result.push(list[firstIdx]);
      if (list.length > 1) {
        const secondIdx = (firstIdx + 1 + ((seed + idx) % (list.length - 1))) % list.length;
        result.push(list[secondIdx]);
      }
    });
    return result;
  }

  // クリア済みミッションのテーマ別カウントを算出（島のSVG要素のアンロック・成長に使用）
  function getThemeProgress(state) {
    const counts = {
      sea_plastic: 0,
      sea_acidification: 0,
      city_light: 0,
      city_ecomark: 0,
      city_native: 0,
      city_localfood: 0,
      forest_compost: 0,
      forest_volunteer: 0,
      forest_organic: 0
    };
    const completedSet = new Set(state.completedNormalIds || []);
    NORMAL_MISSIONS.forEach((m) => {
      if (completedSet.has(m.id) && m.theme && counts[m.theme] !== undefined) {
        counts[m.theme] += 1;
      }
    });
    // デイリークリア履歴も少し加算（図鑑IDから照合）
    const dailyThemeById = {};
    DAILY_MISSION_POOL.forEach((d) => {
      dailyThemeById[d.id] = d.theme;
    });
    (state.zukanEntries || []).forEach((entry) => {
      const theme = dailyThemeById[entry.id];
      if (theme && counts[theme] !== undefined) {
        counts[theme] += 1;
      }
    });
    return counts;
  }

  global.GAME_DATA = {
    AREAS,
    PILLAR_META,
    NORMAL_MISSIONS,
    DAILY_MISSION_POOL,
    SHOP_ITEMS,
    getDailyMissionsForDay,
    getThemeProgress
  };
})(window);
