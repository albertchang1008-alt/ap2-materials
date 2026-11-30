window.MaterialShellContent = {
  "title": "營養素的消化與吸收",
  "slug": "nutrient-absorption",
  "activityId": "dig-nutrient-absorption-v1",
  "materialVersion": "nutrient-absorption-ag1",
  "ui": {
    "opening": "準備開始",
    "start": "開始",
    "ending": "重點整理",
    "endingDone": "完成旅程",
    "truefalse": "是非確認",
    "transition": "準備進入考核",
    "foundation": "第一階段：先備確認",
    "case": "第二階段：情境考核",
    "complete": "本單元通關！",
    "beginAssessment": "開始第一階段",
    "continue": "繼續",
    "correct": "答對了！",
    "map": "總圖",
    "mapTitle": "總圖 · 重點整理",
    "overview": "總覽",
    "teach": "教學",
    "passed": "過關",
    "reset": "重置",
    "zoom": "放大檢視圖片",
    "timeRemaining": "剩下 {n} 秒",
    "assessmentTimeout": "時間到，這題還不熟，請重新開始考核。",
    "restartAssessment": "重新開始考核",
    "retryFoundation": "基礎題重新開始",
    "imageLoading": "圖片載入中",
    "imageRetry": "圖片載入失敗，點此重試",
    "close": "關閉",
    "teachGuide": "先看圖例，認識圖上的編號，再按圖下方每個按鈕切換看圖。全部看過後，按〔看完了，開始作答〕。",
    "textGuide": "先讀完本關說明，再按〔看完了，開始作答〕。",
    "reviewGuide": "切換按鈕看圖，對照相同編號讀圖例；看完按〔返回作答〕。",
    "stateSeen": "已看",
    "stateUnseen": "未看",
    "stateProgress": "已讀完 {seen}／{total} 個狀態；請按標示「未看」的按鈕。",
    "statesDone": "所有狀態都看過了。讀完圖例後，可往下開始作答。",
    "returnTeach": "回去看說明",
    "returnQuiz": "返回作答",
    "returnProgress": "返回原進度",
    "startQuiz": "看完了，開始作答",
    "submit": "確認送出",
    "retry": "再試一次",
    "retryCase": "重新挑戰第二階段",
    "retryEnding": "從第 1 格重來",
    "hint": "看提示",
    "hintLabel": "提示：",
    "next": "下一題",
    "nextLevel": "下一關",
    "showMap": "查看重點整理總圖",
    "summaryLabel": "這關重點：",
    "unselected": "(未選)",
    "resetOrder": "重選順序",
    "expand": "▼ 展開",
    "collapse": "▲ 收起",
    "locked": "過關後打開",
    "more": "看更多",
    "less": "收起",
    "yes": "對",
    "no": "錯",
    "levelHeader": "第 {n}／{total} 關 · {title}",
    "questionHeader": "第 {n}／{total} 題",
    "levelTab": "第 {n} 關",
    "unseen": "還有 {n} 個沒看",
    "passTitle": "第 {n} 關完成",
    "orderBadge": "第 {n} 步",
    "revisit": "回第 {n} 關看",
    "mapNode": "第 {n} 關：{title}",
    "tick": "✓",
    "lock": "🔒",
    "arrow": "↓",
    "legendFrameTitle": "完整圖與圖例",
    "legendRead": "先看圖例",
    "legendReadDone": "放大圖例 · 已看",
    "legendHeading": "圖例",
    "legendDialogTitle": "放大圖例",
    "legendBack": "返回",
    "legendConfirm": "圖例看完了",
    "legendFirstHint": "請先看圖例，認識圖中每種符號。",
    "legendDialogHint": "請查看全部圖例，再按「圖例看完了」。",
    "legendNotReady": "圖例圖片尚未準備完成，請返回後重試。",
    "legendLoadFailed": "圖例圖片載入失敗，請返回後重試。",
    "legendUnavailable": "尚未取樣",
    "legendProgress": "已看 {seen}／{total} 個必看步驟",
    "legendRemaining": "還有 {n} 個必看步驟",
    "focusWhole": "看完整圖",
    "focusZoom": "放大這一區"
  },
  "opening": {
    "prompt": "食物被分解，還要跨過腸道上皮，才能進入循環。從澱粉拆成單醣開始，追蹤醣、蛋白質與脂質各自的消化和吸收路徑。"
  },
  "levels": [
    {
      "id": "L1",
      "title": "醣類先拆成單醣",
      "summary": "澱粉消化由口腔開始，小腸表面雙醣酶接續完成分解。",
      "items": "澱粉消化由口腔開始，小腸表面雙醣酶接續完成分解。",
      "states": [
        {
          "id": "p1",
          "btnText": "澱粉由口腔開始",
          "img": "figures/nutrient-absorption-01.svg",
          "ratio": "待定",
          "caption": "醣類消化把多醣與雙醣水解成可吸收的單醣。澱粉消化從口腔開始，唾液與胰澱粉酶分解澱粉，小腸再接續處理。",
          "highlightNums": [
            "1",
            "6"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝澱粉解為麥芽糖；藍色實線＝雙醣經刷狀緣分解成單醣"
            },
            {
              "num": "1",
              "name": "澱粉",
              "func": "唾液與胰澱粉酶的作用物"
            },
            {
              "num": "2",
              "name": "麥芽糖",
              "func": "分解產物為葡萄糖"
            },
            {
              "num": "3",
              "name": "蔗糖",
              "func": "分解產物為葡萄糖與果糖"
            },
            {
              "num": "4",
              "name": "乳糖",
              "func": "分解產物為葡萄糖與半乳糖"
            },
            {
              "num": "5",
              "name": "刷狀緣",
              "func": "小腸微絨毛表面，雙醣酶在此作用"
            },
            {
              "num": "6",
              "name": "單醣（每個雙醣分成兩個）",
              "func": "綠色為葡萄糖、藍色為果糖、紫色為半乳糖"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L1-p1"
        },
        {
          "id": "p2",
          "btnText": "三種雙醣的產物",
          "img": "figures/nutrient-absorption-01.svg",
          "ratio": "待定",
          "caption": "小腸表面雙醣酶接續作用：麥芽糖產生葡萄糖，蔗糖產生葡萄糖與果糖，乳糖產生葡萄糖與半乳糖；別把後兩組混換。",
          "highlightNums": [
            "2",
            "3",
            "4",
            "6"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝澱粉解為麥芽糖；藍色實線＝雙醣經刷狀緣分解成單醣"
            },
            {
              "num": "1",
              "name": "澱粉",
              "func": "唾液與胰澱粉酶的作用物"
            },
            {
              "num": "2",
              "name": "麥芽糖",
              "func": "分解產物為葡萄糖"
            },
            {
              "num": "3",
              "name": "蔗糖",
              "func": "分解產物為葡萄糖與果糖"
            },
            {
              "num": "4",
              "name": "乳糖",
              "func": "分解產物為葡萄糖與半乳糖"
            },
            {
              "num": "5",
              "name": "刷狀緣",
              "func": "小腸微絨毛表面，雙醣酶在此作用"
            },
            {
              "num": "6",
              "name": "單醣（每個雙醣分成兩個）",
              "func": "綠色為葡萄糖、藍色為果糖、紫色為半乳糖"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L1-p2"
        },
        {
          "id": "p3",
          "btnText": "工具位在刷狀緣",
          "img": "figures/nutrient-absorption-01.svg",
          "ratio": "待定",
          "caption": "麥芽糖酶、蔗糖酶與乳糖酶位於小腸上皮微絨毛表面。刷狀緣酶在接近吸收表面的位置處理食糜，來源與胰腺泡酶不同。",
          "highlightNums": [
            "5"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝澱粉解為麥芽糖；藍色實線＝雙醣經刷狀緣分解成單醣"
            },
            {
              "num": "1",
              "name": "澱粉",
              "func": "唾液與胰澱粉酶的作用物"
            },
            {
              "num": "2",
              "name": "麥芽糖",
              "func": "分解產物為葡萄糖"
            },
            {
              "num": "3",
              "name": "蔗糖",
              "func": "分解產物為葡萄糖與果糖"
            },
            {
              "num": "4",
              "name": "乳糖",
              "func": "分解產物為葡萄糖與半乳糖"
            },
            {
              "num": "5",
              "name": "刷狀緣",
              "func": "小腸微絨毛表面，雙醣酶在此作用"
            },
            {
              "num": "6",
              "name": "單醣（每個雙醣分成兩個）",
              "func": "綠色為葡萄糖、藍色為果糖、紫色為半乳糖"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L1-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "乳糖分解後的單醣組合是何者？",
          "options": [
            {
              "id": "o0",
              "text": "葡萄糖與半乳糖"
            },
            {
              "id": "o1",
              "text": "葡萄糖與果糖"
            },
            {
              "id": "o2",
              "text": "只有果糖"
            },
            {
              "id": "o3",
              "text": "只有半乳糖"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "乳糖分解產物為葡萄糖與半乳糖。",
          "hint": "對照乳糖與蔗糖的差別。",
          "feedbackCorrect": "乳糖分解產物為葡萄糖與半乳糖。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "nutrient-absorption-level-1-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "刷狀緣雙醣酶的位置是何者？",
          "options": [
            {
              "id": "o0",
              "text": "小腸上皮微絨毛表面"
            },
            {
              "id": "o1",
              "text": "胰管上皮內的鹼性液"
            },
            {
              "id": "o2",
              "text": "膽囊儲存的膽汁內"
            },
            {
              "id": "o3",
              "text": "胃壁細胞內的胃酸"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "刷狀緣消化酶位於小腸上皮微絨毛表面。",
          "hint": "先分酶的來源與作用位置。",
          "feedbackCorrect": "刷狀緣消化酶位於小腸上皮微絨毛表面。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "nutrient-absorption-level-1-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L2",
      "title": "單醣跨過小腸上皮",
      "summary": "葡萄糖與半乳糖利用Na+共同運送；果糖的進出採促進性擴散。",
      "items": "葡萄糖與半乳糖利用Na+共同運送；果糖的進出採促進性擴散。",
      "states": [
        {
          "id": "p1",
          "btnText": "入口借用鈉的梯度",
          "img": "figures/nutrient-absorption-02.svg",
          "ratio": "待定",
          "caption": "小腸吸收葡萄糖與半乳糖時，需與Na+共同運送。Na+—K+幫浦維持低細胞內Na+，支持糖的次級主動運輸。",
          "highlightNums": [
            "1",
            "2",
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "腸腔",
              "func": "糖進入上皮前的位置"
            },
            {
              "num": "2",
              "name": "小腸上皮細胞",
              "func": "連接腸腔與血液"
            },
            {
              "num": "3",
              "name": "葡萄糖與半乳糖",
              "func": "與Na+共同運送進細胞"
            },
            {
              "num": "4",
              "name": "Na+—K+幫浦",
              "func": "維持低細胞內Na+"
            },
            {
              "num": "5",
              "name": "果糖",
              "func": "進出皆促進性擴散"
            },
            {
              "num": "6",
              "name": "微血管",
              "func": "接收上皮送出的糖"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L2-p1"
        },
        {
          "id": "p2",
          "btnText": "細胞出去的步驟",
          "img": "figures/nutrient-absorption-02.svg",
          "ratio": "待定",
          "caption": "糖由上皮細胞到微血管採促進性擴散。提供Na+梯度的初級幫浦，與糖共同運輸是不同步驟，不能說每一步都直接耗ATP。",
          "highlightNums": [
            "2",
            "4",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "腸腔",
              "func": "糖進入上皮前的位置"
            },
            {
              "num": "2",
              "name": "小腸上皮細胞",
              "func": "連接腸腔與血液"
            },
            {
              "num": "3",
              "name": "葡萄糖與半乳糖",
              "func": "與Na+共同運送進細胞"
            },
            {
              "num": "4",
              "name": "Na+—K+幫浦",
              "func": "維持低細胞內Na+"
            },
            {
              "num": "5",
              "name": "果糖",
              "func": "進出皆促進性擴散"
            },
            {
              "num": "6",
              "name": "微血管",
              "func": "接收上皮送出的糖"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L2-p2"
        },
        {
          "id": "p3",
          "btnText": "果糖另作比較",
          "img": "figures/nutrient-absorption-02.svg",
          "ratio": "待定",
          "caption": "果糖進入與離開細胞都採促進性擴散，不依Na+共同運送。比較三種單醣時，要逐段看腸腔、細胞與微血管之間的移動。",
          "highlightNums": [
            "1",
            "2",
            "5",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "腸腔",
              "func": "糖進入上皮前的位置"
            },
            {
              "num": "2",
              "name": "小腸上皮細胞",
              "func": "連接腸腔與血液"
            },
            {
              "num": "3",
              "name": "葡萄糖與半乳糖",
              "func": "與Na+共同運送進細胞"
            },
            {
              "num": "4",
              "name": "Na+—K+幫浦",
              "func": "維持低細胞內Na+"
            },
            {
              "num": "5",
              "name": "果糖",
              "func": "進出皆促進性擴散"
            },
            {
              "num": "6",
              "name": "微血管",
              "func": "接收上皮送出的糖"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L2-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "葡萄糖進入小腸上皮的運輸，主要利用哪項條件？",
          "options": [
            {
              "id": "o0",
              "text": "Na+梯度支持共同運送"
            },
            {
              "id": "o1",
              "text": "所有糖都直接由Na+—K+幫浦搬運"
            },
            {
              "id": "o2",
              "text": "不需任何Na+梯度，只靠膽鹽"
            },
            {
              "id": "o3",
              "text": "與果糖相同，完全不依Na+"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "Na+—K+幫浦支持Na+梯度，葡萄糖藉Na+共同運送進入。",
          "hint": "分清提供梯度與共同運送的步驟。",
          "feedbackCorrect": "Na+—K+幫浦支持Na+梯度，葡萄糖藉Na+共同運送進入。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "nutrient-absorption-level-2-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "單醣運輸圖中，哪個編號表示進出皆採促進性擴散的果糖？",
          "options": [
            {
              "id": "o0",
              "text": "5"
            },
            {
              "id": "o1",
              "text": "3"
            },
            {
              "id": "o2",
              "text": "4"
            },
            {
              "id": "o3",
              "text": "6"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "圖中5為果糖，不依Na+共同運送。",
          "hint": "先辨葡萄糖與半乳糖，再比較果糖。",
          "feedbackCorrect": "圖中5為果糖，不依Na+共同運送。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "nutrient-absorption-level-2-2",
          "quizFigure": {
            "img": "figures/nutrient-absorption-02.svg",
            "ratio": "待定",
            "legendMode": "none"
          }
        }
      ]
    },
    {
      "id": "L3",
      "title": "蛋白質的分解接力",
      "summary": "胃先開始，小腸接續形成胺基酸與小胜肽，再進行吸收。",
      "items": "胃先開始，小腸接續形成胺基酸與小胜肽，再進行吸收。",
      "states": [
        {
          "id": "p1",
          "btnText": "胃開始而非胃完成",
          "img": "figures/nutrient-absorption-03.svg",
          "ratio": "待定",
          "caption": "蛋白質消化從胃開始，胃蛋白酶先分解，再由胰蛋白酶、胰凝乳蛋白酶與羧肽酶等接續，不能把所有步驟都放在胃。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝分解蛋白質與多胜肽；綠色箭頭＝胺基酸進血液與門脈"
            },
            {
              "num": "1",
              "name": "胃蛋白酶",
              "func": "開始分解蛋白質"
            },
            {
              "num": "2",
              "name": "胰蛋白酶等",
              "func": "小腸接續分解"
            },
            {
              "num": "3",
              "name": "胺基肽酶",
              "func": "刷狀緣分解多胜肽"
            },
            {
              "num": "4",
              "name": "胺基酸與小胜肽",
              "func": "小腸可吸收形式"
            },
            {
              "num": "5",
              "name": "血液與門脈",
              "func": "運送吸收後胺基酸"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L3-p1"
        },
        {
          "id": "p2",
          "btnText": "表面再處理與吸收",
          "img": "figures/nutrient-absorption-03.svg",
          "ratio": "待定",
          "caption": "圖中 1 至 3 是分解蛋白質的酶。刷狀緣的胺基肽酶分解多胜肽，小腸吸收的形式是 4 所示的胺基酸與小胜肽。",
          "highlightNums": [
            "3",
            "4"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝分解蛋白質與多胜肽；綠色箭頭＝胺基酸進血液與門脈"
            },
            {
              "num": "1",
              "name": "胃蛋白酶",
              "func": "開始分解蛋白質"
            },
            {
              "num": "2",
              "name": "胰蛋白酶等",
              "func": "小腸接續分解"
            },
            {
              "num": "3",
              "name": "胺基肽酶",
              "func": "刷狀緣分解多胜肽"
            },
            {
              "num": "4",
              "name": "胺基酸與小胜肽",
              "func": "小腸可吸收形式"
            },
            {
              "num": "5",
              "name": "血液與門脈",
              "func": "運送吸收後胺基酸"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L3-p2"
        },
        {
          "id": "p3",
          "btnText": "胺基酸接向血液",
          "img": "figures/nutrient-absorption-03.svg",
          "ratio": "待定",
          "caption": "吸收後的胺基酸進入血液及門脈，再送往肝臟與其他組織。這裡追蹤的是吸收後胺基酸，不是把所有營養都套成同一條路。",
          "highlightNums": [
            "4",
            "5"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝分解蛋白質與多胜肽；綠色箭頭＝胺基酸進血液與門脈"
            },
            {
              "num": "1",
              "name": "胃蛋白酶",
              "func": "開始分解蛋白質"
            },
            {
              "num": "2",
              "name": "胰蛋白酶等",
              "func": "小腸接續分解"
            },
            {
              "num": "3",
              "name": "胺基肽酶",
              "func": "刷狀緣分解多胜肽"
            },
            {
              "num": "4",
              "name": "胺基酸與小胜肽",
              "func": "小腸可吸收形式"
            },
            {
              "num": "5",
              "name": "血液與門脈",
              "func": "運送吸收後胺基酸"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L3-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "蛋白質消化與吸收的敘述何者正確？",
          "options": [
            {
              "id": "o0",
              "text": "由胃開始，小腸接續，可吸收胺基酸與小胜肽"
            },
            {
              "id": "o1",
              "text": "全部只在胃完成，只有完整蛋白可吸收"
            },
            {
              "id": "o2",
              "text": "全部由膽鹽水解成單醣"
            },
            {
              "id": "o3",
              "text": "只在大腸由胰島素分解"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "蛋白質由胃開始消化，小腸接續分解與吸收胺基酸及小胜肽。",
          "hint": "區分起點與後續步驟。",
          "feedbackCorrect": "蛋白質由胃開始消化，小腸接續分解與吸收胺基酸及小胜肽。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "nutrient-absorption-level-3-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "吸收後胺基酸可循何種路徑運送？",
          "options": [
            {
              "id": "o0",
              "text": "血液與門脈"
            },
            {
              "id": "o1",
              "text": "全部先包成乳糜微粒"
            },
            {
              "id": "o2",
              "text": "全部經膽囊管"
            },
            {
              "id": "o3",
              "text": "全部隨膽汁流回腸腔"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "胺基酸進入血液及門脈，送往肝臟與其他組織。",
          "hint": "先辨胺基酸與長鏈脂質。",
          "feedbackCorrect": "胺基酸進入血液及門脈，送往肝臟與其他組織。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "nutrient-absorption-level-3-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L4",
      "title": "脂肪先乳化再水解",
      "summary": "膽鹽增加接觸面，脂肪酶水解三酸甘油酯，微膠粒協助產物接近上皮。",
      "items": "膽鹽增加接觸面，脂肪酶水解三酸甘油酯，微膠粒協助產物接近上皮。",
      "states": [
        {
          "id": "p1",
          "btnText": "乳化增加接觸面",
          "img": "figures/nutrient-absorption-04.svg",
          "ratio": "待定",
          "caption": "兩個淺綠圓都代表膽鹽（2）。膽鹽把大油滴分散成小油滴，增加與脂肪酶的接觸面。乳化本身沒有水解脂肪。",
          "highlightNums": [
            "1",
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "大油滴",
              "func": "乳化前"
            },
            {
              "num": "2",
              "name": "膽鹽",
              "func": "親水與親脂，協助乳化"
            },
            {
              "num": "3",
              "name": "分散的小油滴",
              "func": "接觸面增加"
            },
            {
              "num": "4",
              "name": "胰脂肪酶",
              "func": "水解三酸甘油酯"
            },
            {
              "num": "5",
              "name": "輔脂酶",
              "func": "協助脂肪酶附著"
            },
            {
              "num": "6",
              "name": "微膠粒",
              "func": "腸腔中接近上皮"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L4-p1"
        },
        {
          "id": "p2",
          "btnText": "脂肪酶與輔脂酶",
          "img": "figures/nutrient-absorption-04.svg",
          "ratio": "待定",
          "caption": "胰脂肪酶作用於三酸甘油酯，產生脂肪酸與單酸甘油酯；輔脂酶（又稱輔脂解酶）幫助胰脂肪酶附著油滴，不把輔助附著等同水解本身。",
          "highlightNums": [
            "3",
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "大油滴",
              "func": "乳化前"
            },
            {
              "num": "2",
              "name": "膽鹽",
              "func": "親水與親脂，協助乳化"
            },
            {
              "num": "3",
              "name": "分散的小油滴",
              "func": "接觸面增加"
            },
            {
              "num": "4",
              "name": "胰脂肪酶",
              "func": "水解三酸甘油酯"
            },
            {
              "num": "5",
              "name": "輔脂酶",
              "func": "協助脂肪酶附著"
            },
            {
              "num": "6",
              "name": "微膠粒",
              "func": "腸腔中接近上皮"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L4-p2"
        },
        {
          "id": "p3",
          "btnText": "微膠粒接近上皮",
          "img": "figures/nutrient-absorption-04.svg",
          "ratio": "待定",
          "caption": "脂質消化產物與膽鹽可形成微膠粒，在腸腔中協助接近上皮。這是吸收前的協助，與細胞內重新包裝的乳糜微粒不同。",
          "highlightNums": [
            "2",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "大油滴",
              "func": "乳化前"
            },
            {
              "num": "2",
              "name": "膽鹽",
              "func": "親水與親脂，協助乳化"
            },
            {
              "num": "3",
              "name": "分散的小油滴",
              "func": "接觸面增加"
            },
            {
              "num": "4",
              "name": "胰脂肪酶",
              "func": "水解三酸甘油酯"
            },
            {
              "num": "5",
              "name": "輔脂酶",
              "func": "協助脂肪酶附著"
            },
            {
              "num": "6",
              "name": "微膠粒",
              "func": "腸腔中接近上皮"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L4-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "膽鹽乳化脂肪的主要意義為何？",
          "options": [
            {
              "id": "o0",
              "text": "分散油滴，增加脂肪與酶的接觸面"
            },
            {
              "id": "o1",
              "text": "膽鹽本身就是水解脂肪的酶"
            },
            {
              "id": "o2",
              "text": "把所有脂質直接送進門脈"
            },
            {
              "id": "o3",
              "text": "在血液中形成刷狀緣酶"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "乳化增加接觸面，本身不是酶促水解。",
          "hint": "分清分散與水解。",
          "feedbackCorrect": "乳化增加接觸面，本身不是酶促水解。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "nutrient-absorption-level-4-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "輔脂酶在脂肪消化中提供什麼協助？",
          "options": [
            {
              "id": "o0",
              "text": "幫助胰脂肪酶附著脂肪油滴"
            },
            {
              "id": "o1",
              "text": "取代膽囊製造膽汁"
            },
            {
              "id": "o2",
              "text": "把胰脂肪酶變成胰島素"
            },
            {
              "id": "o3",
              "text": "直接將葡萄糖運入上皮"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "輔脂酶協助胰脂肪酶附著油滴。",
          "hint": "注意協助附著的角色。",
          "feedbackCorrect": "輔脂酶協助胰脂肪酶附著油滴。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "nutrient-absorption-level-4-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L5",
      "title": "長鏈脂質重新包裝",
      "summary": "長鏈脂質形成乳糜微粒進乳糜管，較短鏈脂肪酸可走門脈。",
      "items": "長鏈脂質形成乳糜微粒進乳糜管，較短鏈脂肪酸可走門脈。",
      "states": [
        {
          "id": "p1",
          "btnText": "上皮內重新包裝",
          "img": "figures/nutrient-absorption-05.svg",
          "ratio": "待定",
          "caption": "中央淡黃框代表小腸上皮細胞。長鏈脂肪酸在細胞內重新酯化成三酸甘油酯，再與膽固醇酯、蛋白質及磷脂質形成乳糜微粒。",
          "highlightNums": [
            "1",
            "2",
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "長鏈脂肪酸",
              "func": "進入上皮後重新酯化"
            },
            {
              "num": "2",
              "name": "三酸甘油酯",
              "func": "乳糜微粒成分之一"
            },
            {
              "num": "3",
              "name": "膽固醇酯、蛋白質與磷脂質",
              "func": "共同包裝"
            },
            {
              "num": "4",
              "name": "乳糜微粒",
              "func": "細胞內形成後運送"
            },
            {
              "num": "5",
              "name": "乳糜管",
              "func": "淋巴運送起點"
            },
            {
              "num": "6",
              "name": "胸管與靜脈",
              "func": "淋巴回到靜脈"
            },
            {
              "num": "7",
              "name": "較短鏈脂肪酸",
              "func": "可直接進門脈微血管"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L5-p1"
        },
        {
          "id": "p2",
          "btnText": "接上淋巴再回靜脈",
          "img": "figures/nutrient-absorption-05.svg",
          "ratio": "待定",
          "caption": "乳糜微粒進入乳糜管，循淋巴、胸管回到靜脈。較短鏈脂肪酸則可直接進門脈微血管，不能把所有脂肪都排成同一條路。",
          "highlightNums": [
            "4",
            "5",
            "6",
            "7"
          ],
          "legends": [
            {
              "num": "1",
              "name": "長鏈脂肪酸",
              "func": "進入上皮後重新酯化"
            },
            {
              "num": "2",
              "name": "三酸甘油酯",
              "func": "乳糜微粒成分之一"
            },
            {
              "num": "3",
              "name": "膽固醇酯、蛋白質與磷脂質",
              "func": "共同包裝"
            },
            {
              "num": "4",
              "name": "乳糜微粒",
              "func": "細胞內形成後運送"
            },
            {
              "num": "5",
              "name": "乳糜管",
              "func": "淋巴運送起點"
            },
            {
              "num": "6",
              "name": "胸管與靜脈",
              "func": "淋巴回到靜脈"
            },
            {
              "num": "7",
              "name": "較短鏈脂肪酸",
              "func": "可直接進門脈微血管"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L5-p2"
        },
        {
          "id": "p3",
          "btnText": "兩種微粒分位置",
          "img": "figures/nutrient-absorption-05.svg",
          "ratio": "待定",
          "caption": "微膠粒位在腸腔，協助脂質接近上皮；乳糜微粒在細胞內形成後負責運送。先看位置與前後步驟，再區分兩種相近名稱。",
          "highlightNums": [
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "長鏈脂肪酸",
              "func": "進入上皮後重新酯化"
            },
            {
              "num": "2",
              "name": "三酸甘油酯",
              "func": "乳糜微粒成分之一"
            },
            {
              "num": "3",
              "name": "膽固醇酯、蛋白質與磷脂質",
              "func": "共同包裝"
            },
            {
              "num": "4",
              "name": "乳糜微粒",
              "func": "細胞內形成後運送"
            },
            {
              "num": "5",
              "name": "乳糜管",
              "func": "淋巴運送起點"
            },
            {
              "num": "6",
              "name": "胸管與靜脈",
              "func": "淋巴回到靜脈"
            },
            {
              "num": "7",
              "name": "較短鏈脂肪酸",
              "func": "可直接進門脈微血管"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L5-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "乳糜微粒的成分組合何者正確？",
          "options": [
            {
              "id": "o0",
              "text": "三酸甘油酯、膽固醇酯、蛋白質及磷脂質"
            },
            {
              "id": "o1",
              "text": "只有三酸甘油酯而沒有其他成分"
            },
            {
              "id": "o2",
              "text": "只有葡萄糖與半乳糖"
            },
            {
              "id": "o3",
              "text": "只有膽鹽與水"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "長鏈脂質重酯化後，與其他成分組成乳糜微粒。",
          "hint": "留意共同包裝的成分。",
          "feedbackCorrect": "長鏈脂質重酯化後，與其他成分組成乳糜微粒。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "nutrient-absorption-level-5-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "乳糜微粒進入乳糜管後的路線何者正確？",
          "options": [
            {
              "id": "o0",
              "text": "淋巴、胸管、靜脈"
            },
            {
              "id": "o1",
              "text": "總膽管、膽囊管、肝管"
            },
            {
              "id": "o2",
              "text": "先進腸腔，再由胰管入血"
            },
            {
              "id": "o3",
              "text": "直接經門脈進肝，完全不走淋巴"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "乳糜微粒循淋巴、胸管回到靜脈。",
          "hint": "分清長鏈脂質與較短鏈脂肪酸。",
          "feedbackCorrect": "乳糜微粒循淋巴、胸管回到靜脈。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "nutrient-absorption-level-5-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L6",
      "title": "水分與維生素的吸收",
      "summary": "小腸負責主要吸收，大腸補收；維生素按水、脂溶性及特殊條件辨路。",
      "items": "小腸負責主要吸收，大腸補收；維生素按水、脂溶性及特殊條件辨路。",
      "states": [
        {
          "id": "p1",
          "btnText": "主要吸收與補收",
          "img": "figures/nutrient-absorption-06.svg",
          "ratio": "待定",
          "caption": "兩條藍箭頭代表小腸與結腸都會吸收水分。小腸吸收大部分水和營養，結腸接著吸收剩餘的水及電解質。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "藍色實線＝水被吸收；黑實線＝小腸吸收各類維生素"
            },
            {
              "num": "1",
              "name": "小腸",
              "func": "主要營養及水分吸收"
            },
            {
              "num": "2",
              "name": "結腸",
              "func": "回收剩餘水與電解質"
            },
            {
              "num": "3",
              "name": "水",
              "func": "隨滲透壓差被吸收"
            },
            {
              "num": "4",
              "name": "維生素 B 群與 C",
              "func": "水溶性"
            },
            {
              "num": "5",
              "name": "A、D、E、K",
              "func": "脂溶性，隨脂質經乳糜管"
            },
            {
              "num": "6",
              "name": "維生素 B12",
              "func": "B 群之一：需胃內在因子，在迴腸吸收"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L6-p1"
        },
        {
          "id": "p2",
          "btnText": "鈉與水機制不同",
          "img": "figures/nutrient-absorption-06.svg",
          "ratio": "待定",
          "caption": "小腸鈉吸收主要藉主動運輸，水隨滲透壓差進入。十二指腸可主動吸收鈣；鐵以Fe2+較易吸收。水分與電解質未充分吸收會影響體液平衡。",
          "highlightNums": [
            "1",
            "3"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "藍色實線＝水被吸收；黑實線＝小腸吸收各類維生素"
            },
            {
              "num": "1",
              "name": "小腸",
              "func": "主要營養及水分吸收"
            },
            {
              "num": "2",
              "name": "結腸",
              "func": "回收剩餘水與電解質"
            },
            {
              "num": "3",
              "name": "水",
              "func": "隨滲透壓差被吸收"
            },
            {
              "num": "4",
              "name": "維生素 B 群與 C",
              "func": "水溶性"
            },
            {
              "num": "5",
              "name": "A、D、E、K",
              "func": "脂溶性，隨脂質經乳糜管"
            },
            {
              "num": "6",
              "name": "維生素 B12",
              "func": "B 群之一：需胃內在因子，在迴腸吸收"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L6-p2"
        },
        {
          "id": "p3",
          "btnText": "維生素分類與例外",
          "img": "figures/nutrient-absorption-06.svg",
          "ratio": "待定",
          "caption": "B與C屬水溶性。A、D、E、K屬脂溶性，需膽汁與脂肪酶協助，隨脂質經乳糜管。B12需胃內在因子，在小腸的迴腸吸收。",
          "highlightNums": [
            "4",
            "5",
            "6"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "藍色實線＝水被吸收；黑實線＝小腸吸收各類維生素"
            },
            {
              "num": "1",
              "name": "小腸",
              "func": "主要營養及水分吸收"
            },
            {
              "num": "2",
              "name": "結腸",
              "func": "回收剩餘水與電解質"
            },
            {
              "num": "3",
              "name": "水",
              "func": "隨滲透壓差被吸收"
            },
            {
              "num": "4",
              "name": "維生素 B 群與 C",
              "func": "水溶性"
            },
            {
              "num": "5",
              "name": "A、D、E、K",
              "func": "脂溶性，隨脂質經乳糜管"
            },
            {
              "num": "6",
              "name": "維生素 B12",
              "func": "B 群之一：需胃內在因子，在迴腸吸收"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "nutrient-absorption-node-L6-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "消化道的水分吸收分工何者正確？",
          "options": [
            {
              "id": "o0",
              "text": "小腸吸收大部分，結腸接續回收剩餘量"
            },
            {
              "id": "o1",
              "text": "全部只在結腸吸收"
            },
            {
              "id": "o2",
              "text": "全部由胃直接送進淋巴"
            },
            {
              "id": "o3",
              "text": "小腸只吸醣，完全不吸水"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "小腸主要吸收，結腸接續回收剩餘水與電解質。",
          "hint": "區分主要場所與末端補收。",
          "feedbackCorrect": "小腸主要吸收，結腸接續回收剩餘水與電解質。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "nutrient-absorption-level-6-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "B12的分類與吸收條件何者正確？",
          "options": [
            {
              "id": "o0",
              "text": "水溶性，需胃內在因子並在迴腸吸收"
            },
            {
              "id": "o1",
              "text": "脂溶性，完全不需胃內在因子"
            },
            {
              "id": "o2",
              "text": "水溶性，所以不需任何特殊條件"
            },
            {
              "id": "o3",
              "text": "與A、D、E、K完全相同，只走脂質途徑"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "B12水溶性，但仍有內在因子與迴腸的特殊條件。",
          "hint": "分類不能取代個別吸收條件。",
          "feedbackCorrect": "B12水溶性，但仍有內在因子與迴腸的特殊條件。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "nutrient-absorption-level-6-2",
          "quizNoFigure": true
        }
      ]
    }
  ],
  "encouragement": {
    "correct": [
      "答對！這題你判斷得很穩 👍",
      "漂亮，觀念抓得很準 🎯",
      "沒錯，你已經把重點串起來了 🔗",
      "正確！這種判斷，以後在臨床很用得上 🩺",
      "對了！你的推理一步一步都站得住 🧠",
      "好眼力，陷阱選項沒騙到你 👀",
      "答對了，這題其實不簡單喔 ✨",
      "很好，保持這個節奏 🎵",
      "正確！看得出你有認真讀過 📖",
      "完全正確，給自己按個讚 👏",
      "沒錯！記住現在這個感覺 💡",
      "精準！下一題也交給你了 🚀",
      "答對！你的大腦今天狀態很好 ⚡",
      "正確，這個觀念你已經是自己的了 🌱"
    ],
    "levelPass": [
      "又破一關！你正在一塊一塊拼出完整的地圖 🧩",
      "這一關的重點，已經收進你的口袋了 🎒",
      "學習就是這樣，一關一關慢慢變強 💪",
      "累了就休息一下，你的進度都幫你記著 ☕",
      "今天的專注，就是之後考試時的底氣 🔥",
      "每多懂一點，將來照顧病人就多一分把握 💙",
      "很穩！下一關會用到剛剛學的東西喔 🔜",
      "把剛學的名詞小聲唸一次，會記得更牢 🗣️",
      "你比剛開始的自己，又多懂了一些 📈",
      "難的地方你都撐過來了，給自己一點掌聲 👏",
      "這一關過得漂亮，繼續往前走吧 🌟",
      "記不住也沒關係，總圖隨時可以回來複習 🗺️"
    ],
    "finish": "分清腸腔消化、上皮吸收與後續運送；醣和胺基酸可接向血液，長鏈脂質經重新包裝走淋巴，微膠粒與乳糜微粒也各有位置。"
  },
  "ending": {
    "prompt": "重點整理",
    "steps": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "澱粉消化的起點為何？",
        "options": [
          {
            "id": "o0",
            "text": "口腔"
          },
          {
            "id": "o1",
            "text": "胃"
          },
          {
            "id": "o2",
            "text": "結腸"
          },
          {
            "id": "o3",
            "text": "肝門靜脈"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "澱粉消化始於口腔。",
        "hint": "",
        "feedbackCorrect": "澱粉消化始於口腔。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-ending-1",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "微膠粒與乳糜微粒的關係何者正確？",
        "options": [
          {
            "id": "o0",
            "text": "前者在腸腔助吸收，後者細胞內形成後運送"
          },
          {
            "id": "o1",
            "text": "兩者都是腸腔中的同一種粒子"
          },
          {
            "id": "o2",
            "text": "兩者都在血液中直接分解澱粉"
          },
          {
            "id": "o3",
            "text": "前者走胰管，後者由膽囊造出"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "微膠粒與乳糜微粒的位置與作用不同。",
        "hint": "",
        "feedbackCorrect": "微膠粒與乳糜微粒的位置與作用不同。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-ending-2",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "脂溶性維生素的組合為何？",
        "options": [
          {
            "id": "o0",
            "text": "A、D、E、K"
          },
          {
            "id": "o1",
            "text": "B1、B2、B12、C"
          },
          {
            "id": "o2",
            "text": "A、B12、C、K"
          },
          {
            "id": "o3",
            "text": "只有B與C"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "A、D、E、K為脂溶性維生素。",
        "hint": "",
        "feedbackCorrect": "A、D、E、K為脂溶性維生素。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-ending-3",
        "quizNoFigure": true
      }
    ],
    "completeMessage": "分清腸腔消化、上皮吸收與後續運送；醣和胺基酸可接向血液，長鏈脂質經重新包裝走淋巴，微膠粒與乳糜微粒也各有位置。"
  },
  "truefalse": [
    {
      "id": "nutrient-absorption-tf-1",
      "statement": "果糖進出小腸上皮都必須與Na+共同運送。",
      "answer": false,
      "feedback": "果糖進出皆採促進性擴散，不依Na+共同運送。",
      "template": "choice",
      "mode": "single",
      "prompt": "果糖進出小腸上皮都必須與Na+共同運送。",
      "feedbackWrong": "果糖進出皆採促進性擴散，不依Na+共同運送。",
      "feedbackCorrect": "果糖進出皆採促進性擴散，不依Na+共同運送。",
      "options": [
        {
          "id": true,
          "text": "對"
        },
        {
          "id": false,
          "text": "錯"
        }
      ],
      "bankEligible": false
    },
    {
      "id": "nutrient-absorption-tf-2",
      "statement": "小胜肽也可作為小腸吸收的形式。",
      "answer": true,
      "feedback": "小腸可吸收胺基酸與小胜肽，不只有胺基酸。",
      "template": "choice",
      "mode": "single",
      "prompt": "小胜肽也可作為小腸吸收的形式。",
      "feedbackWrong": "小腸可吸收胺基酸與小胜肽，不只有胺基酸。",
      "feedbackCorrect": "小腸可吸收胺基酸與小胜肽，不只有胺基酸。",
      "options": [
        {
          "id": true,
          "text": "對"
        },
        {
          "id": false,
          "text": "錯"
        }
      ],
      "bankEligible": false
    },
    {
      "id": "nutrient-absorption-tf-3",
      "statement": "膽鹽的乳化作用就是酶促水解。",
      "answer": false,
      "feedback": "乳化增加接觸面，本身不是酶促水解。",
      "template": "choice",
      "mode": "single",
      "prompt": "膽鹽的乳化作用就是酶促水解。",
      "feedbackWrong": "乳化增加接觸面，本身不是酶促水解。",
      "feedbackCorrect": "乳化增加接觸面，本身不是酶促水解。",
      "options": [
        {
          "id": true,
          "text": "對"
        },
        {
          "id": false,
          "text": "錯"
        }
      ],
      "bankEligible": false
    }
  ],
  "assessment": {
    "intro": "六關完成了。接下來先做先備確認，再把概念用在短情境中；答錯可以回到對應關卡複習。",
    "foundation": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "蔗糖分解的產物為何？",
        "options": [
          {
            "id": "o0",
            "text": "葡萄糖與果糖"
          },
          {
            "id": "o1",
            "text": "葡萄糖與半乳糖"
          },
          {
            "id": "o2",
            "text": "只有半乳糖"
          },
          {
            "id": "o3",
            "text": "脂肪酸與單酸甘油酯"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "蔗糖產生葡萄糖與果糖。",
        "hint": "",
        "feedbackCorrect": "蔗糖產生葡萄糖與果糖。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-foundation-q01",
        "quizNoFigure": true,
        "revisitLevel": "L1",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "葡萄糖由上皮細胞到微血管的方式為何？",
        "options": [
          {
            "id": "o0",
            "text": "促進性擴散"
          },
          {
            "id": "o1",
            "text": "每一步都直接由Na+—K+幫浦搬運"
          },
          {
            "id": "o2",
            "text": "膽鹽乳化"
          },
          {
            "id": "o3",
            "text": "乳糜微粒包裝"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "糖由細胞到微血管採促進性擴散。",
        "hint": "",
        "feedbackCorrect": "糖由細胞到微血管採促進性擴散。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-foundation-q02",
        "quizNoFigure": true,
        "revisitLevel": "L2",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "刷狀緣分解多胜肽的酶是何者？",
        "options": [
          {
            "id": "o0",
            "text": "胺基肽酶"
          },
          {
            "id": "o1",
            "text": "乳糖酶"
          },
          {
            "id": "o2",
            "text": "蔗糖酶"
          },
          {
            "id": "o3",
            "text": "胰澱粉酶"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胺基肽酶分解多胜肽。",
        "hint": "",
        "feedbackCorrect": "胺基肽酶分解多胜肽。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-foundation-q03",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "胰脂肪酶作用於三酸甘油酯，可產生何者？",
        "options": [
          {
            "id": "o0",
            "text": "脂肪酸與單酸甘油酯"
          },
          {
            "id": "o1",
            "text": "葡萄糖與半乳糖"
          },
          {
            "id": "o2",
            "text": "核苷酸"
          },
          {
            "id": "o3",
            "text": "只有完整蛋白質"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胰脂肪酶可形成脂肪酸與單酸甘油酯。",
        "hint": "",
        "feedbackCorrect": "胰脂肪酶可形成脂肪酸與單酸甘油酯。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-foundation-q04",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "較短鏈脂肪酸可直接進入何處？",
        "options": [
          {
            "id": "o0",
            "text": "門脈微血管"
          },
          {
            "id": "o1",
            "text": "膽囊管"
          },
          {
            "id": "o2",
            "text": "主胰管"
          },
          {
            "id": "o3",
            "text": "胃腺腔"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "較短鏈脂肪酸可直接進門脈微血管。",
        "hint": "",
        "feedbackCorrect": "較短鏈脂肪酸可直接進門脈微血管。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-foundation-q05",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "水分進入小腸的主要機制為何？",
        "options": [
          {
            "id": "o0",
            "text": "隨滲透壓差進入"
          },
          {
            "id": "o1",
            "text": "水分子都直接由Na+—K+幫浦搬運"
          },
          {
            "id": "o2",
            "text": "膽鹽把水打包成乳糜微粒"
          },
          {
            "id": "o3",
            "text": "水必須先由酶水解"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "水隨滲透壓差進入，與鈉的主動運輸分開。",
        "hint": "",
        "feedbackCorrect": "水隨滲透壓差進入，與鈉的主動運輸分開。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-foundation-q06",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 45
      }
    ],
    "case": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "把所有醣類都交給澱粉酶，哪項修正最合適？",
        "options": [
          {
            "id": "o0",
            "text": "雙醣還需要相對應的雙醣酶處理"
          },
          {
            "id": "o1",
            "text": "澱粉酶就是乳糖酶，無需修正"
          },
          {
            "id": "o2",
            "text": "雙醣完全不需消化即可當成所有單醣"
          },
          {
            "id": "o3",
            "text": "用膽鹽取代所有雙醣酶"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "澱粉酶不能消化所有醣類，乳糖等需相應雙醣酶。",
        "hint": "",
        "feedbackCorrect": "澱粉酶不能消化所有醣類，乳糖等需相應雙醣酶。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-case-q01",
        "quizNoFigure": true,
        "revisitLevel": "L1",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "說明Na+—K+幫浦在糖吸收中的角色，何者正確？",
        "options": [
          {
            "id": "o0",
            "text": "提供低胞內Na+條件，支持次級主動運輸"
          },
          {
            "id": "o1",
            "text": "直接負責每一步糖的搬運"
          },
          {
            "id": "o2",
            "text": "專門把所有果糖與Na+共同送入"
          },
          {
            "id": "o3",
            "text": "只負責膽鹽乳化，與梯度無關"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "幫浦提供梯度，與糖共同運輸屬不同步驟。",
        "hint": "",
        "feedbackCorrect": "幫浦提供梯度，與糖共同運輸屬不同步驟。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-case-q02",
        "quizNoFigure": true,
        "revisitLevel": "L2",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "同學說蛋白質在胃內已全部消化完畢，應如何修正？",
        "options": [
          {
            "id": "o0",
            "text": "小腸仍接續分解，並吸收胺基酸與小胜肽"
          },
          {
            "id": "o1",
            "text": "改說全部在口腔完成"
          },
          {
            "id": "o2",
            "text": "改說只在結腸吸收完整蛋白"
          },
          {
            "id": "o3",
            "text": "改說蛋白質全由膽鹽水解"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胃是起點，小腸接續消化與吸收。",
        "hint": "",
        "feedbackCorrect": "胃是起點，小腸接續消化與吸收。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-case-q03",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "脂質包裝圖上，哪個編號表示細胞內形成、之後進乳糜管的乳糜微粒？",
        "options": [
          {
            "id": "o0",
            "text": "4"
          },
          {
            "id": "o1",
            "text": "1"
          },
          {
            "id": "o2",
            "text": "2"
          },
          {
            "id": "o3",
            "text": "7"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "圖中4為乳糜微粒，在細胞內形成後進乳糜管運送。",
        "hint": "",
        "feedbackCorrect": "圖中4為乳糜微粒，在細胞內形成後進乳糜管運送。",
        "bankEligible": false,
        "quizImgState": null,
        "id": "nutrient-absorption-case-q04",
        "quizFigure": {
          "img": "figures/nutrient-absorption-05.svg",
          "ratio": "待定",
          "legendMode": "none"
        },
        "revisitLevel": "L5",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "B12已被分類為水溶性，還需要追蹤哪組條件？",
        "options": [
          {
            "id": "o0",
            "text": "胃內在因子與迴腸"
          },
          {
            "id": "o1",
            "text": "只需膽汁與胰脂肪酶，不需內在因子"
          },
          {
            "id": "o2",
            "text": "只看結腸水分回收"
          },
          {
            "id": "o3",
            "text": "只看Na+共同運送，與胃和迴腸無關"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "B12水溶性，但吸收仍需胃內在因子並連結迴腸。",
        "hint": "",
        "feedbackCorrect": "B12水溶性，但吸收仍需胃內在因子並連結迴腸。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "nutrient-absorption-case-q05",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 60
      }
    ],
    "passMessage": "兩階段都完成了！",
    "failMessage": "這一題再想一想，回顧後從本階段第一題重新開始。",
    "requireFigures": true
  },
  "tracking": {
    "nodeIds": [
      "nutrient-absorption-node-L1-p1",
      "nutrient-absorption-node-L1-p2",
      "nutrient-absorption-node-L1-p3",
      "nutrient-absorption-node-L2-p1",
      "nutrient-absorption-node-L2-p2",
      "nutrient-absorption-node-L2-p3",
      "nutrient-absorption-node-L3-p1",
      "nutrient-absorption-node-L3-p2",
      "nutrient-absorption-node-L3-p3",
      "nutrient-absorption-node-L4-p1",
      "nutrient-absorption-node-L4-p2",
      "nutrient-absorption-node-L4-p3",
      "nutrient-absorption-node-L5-p1",
      "nutrient-absorption-node-L5-p2",
      "nutrient-absorption-node-L5-p3",
      "nutrient-absorption-node-L6-p1",
      "nutrient-absorption-node-L6-p2",
      "nutrient-absorption-node-L6-p3"
    ],
    "questionIds": {
      "levels": {
        "L1": [
          "nutrient-absorption-level-1-1",
          "nutrient-absorption-level-1-2"
        ],
        "L2": [
          "nutrient-absorption-level-2-1",
          "nutrient-absorption-level-2-2"
        ],
        "L3": [
          "nutrient-absorption-level-3-1",
          "nutrient-absorption-level-3-2"
        ],
        "L4": [
          "nutrient-absorption-level-4-1",
          "nutrient-absorption-level-4-2"
        ],
        "L5": [
          "nutrient-absorption-level-5-1",
          "nutrient-absorption-level-5-2"
        ],
        "L6": [
          "nutrient-absorption-level-6-1",
          "nutrient-absorption-level-6-2"
        ]
      },
      "ending": [
        "nutrient-absorption-ending-1",
        "nutrient-absorption-ending-2",
        "nutrient-absorption-ending-3"
      ],
      "truefalse": [
        "nutrient-absorption-tf-1",
        "nutrient-absorption-tf-2",
        "nutrient-absorption-tf-3"
      ],
      "foundation": [
        "nutrient-absorption-foundation-q01",
        "nutrient-absorption-foundation-q02",
        "nutrient-absorption-foundation-q03",
        "nutrient-absorption-foundation-q04",
        "nutrient-absorption-foundation-q05",
        "nutrient-absorption-foundation-q06"
      ],
      "case": [
        "nutrient-absorption-case-q01",
        "nutrient-absorption-case-q02",
        "nutrient-absorption-case-q03",
        "nutrient-absorption-case-q04",
        "nutrient-absorption-case-q05"
      ]
    },
    "nodeTotal": 18,
    "questionTotal": 29
  }
};
