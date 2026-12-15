window.MaterialShellContent = {
  "title": "胰島與血糖調節",
  "slug": "pancreatic-islets",
  "activityId": "endo-pancreatic-islets-v1",
  "materialVersion": "pancreatic-islets-ag1",
  "legendDisplay": "compact",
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
    "stateProgress": "已看 {seen}／{total} 個狀態；請按標示「未看」的按鈕。",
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
    "prompt": "先分清內分泌與外分泌、複習血糖的負回饋，再看胰島的細胞、胰島素與升糖素怎麼分工，低血糖時誰來救援，接著認識松果腺與褪黑素，最後對照胰島素過多或缺乏。"
  },
  "levels": [
    {
      "id": "L1",
      "title": "基礎背景：內分泌、血糖與名詞",
      "summary": "先分清內分泌與外分泌，認識胰島素的化學類別，再看血糖為什麼需要兩種激素一起調節。",
      "noFigure": true,
      "body": "① 內分泌腺把激素釋入血液，送到有專一接受器的標的細胞；外分泌腺則經導管送出。胰臟兩種都有。\n② 激素依化學結構分胺類、胜肽與蛋白質類、類固醇類；胰島素屬胜肽與蛋白質類激素，是水溶性。\n③ 血糖要維持恆定：胰島素與升糖素以相反方向調節血糖。高血糖促進胰島素分泌，空腹或低血糖促進升糖素分泌，屬負回饋。\n④ 先分清兩個名詞：肝糖生成與糖質新生名稱相近，是不同的路徑。",
      "nodeId": "pancreatic-islets-node-L1-text",
      "states": [],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "內分泌腺分泌的激素主要經由什麼送到標的細胞？",
          "options": [
            {
              "id": "o0",
              "text": "血液"
            },
            {
              "id": "o1",
              "text": "導管"
            },
            {
              "id": "o2",
              "text": "外分泌腺"
            },
            {
              "id": "o3",
              "text": "標的細胞的接受器"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "內分泌用血液輸送，外分泌用導管輸送。",
          "hint": "想想內分泌腺沒有導管時，激素要靠什麼送到標的細胞。",
          "feedbackCorrect": "內分泌用血液輸送，外分泌用導管輸送。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "pancreatic-islets-level-1-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "胰島素在化學分類上屬於哪一類激素？",
          "options": [
            {
              "id": "o0",
              "text": "胜肽與蛋白質類"
            },
            {
              "id": "o1",
              "text": "類固醇類"
            },
            {
              "id": "o2",
              "text": "胺類"
            },
            {
              "id": "o3",
              "text": "不屬於任何激素類別"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "胰島素屬胜肽與蛋白質類激素，為水溶性。",
          "hint": "它是水溶性的激素。",
          "feedbackCorrect": "胰島素屬胜肽與蛋白質類激素，為水溶性。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "pancreatic-islets-level-1-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "胰島素與升糖素對血糖的調節方向是？",
          "options": [
            {
              "id": "o0",
              "text": "相反"
            },
            {
              "id": "o1",
              "text": "相同"
            },
            {
              "id": "o2",
              "text": "都只升高血糖"
            },
            {
              "id": "o3",
              "text": "都只降低血糖"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "胰島素與升糖素以相反方向調節血糖，屬負回饋。",
          "hint": "一個在吃飽後、一個在空腹時出場。",
          "feedbackCorrect": "胰島素與升糖素以相反方向調節血糖，屬負回饋。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "pancreatic-islets-level-1-3",
          "quizNoFigure": true
        }
      ],
      "items": "先分清內分泌與外分泌，認識胰島素的化學類別，再看血糖為什麼需要兩種激素一起調節。"
    },
    {
      "id": "L2",
      "title": "胰島：胰臟裡的內分泌小島",
      "summary": "胰島是胰臟的內分泌部分，激素直接進血液；α、β、δ、F細胞分別分泌升糖素、胰島素、體制素與胰多肽。",
      "items": "胰島是胰臟的內分泌部分，激素直接進血液；α、β、δ、F細胞分別分泌升糖素、胰島素、體制素與胰多肽。",
      "states": [
        {
          "id": "p1",
          "btnText": "腺泡與胰島",
          "img": "figures/pancreatic-islets-01.svg",
          "ratio": "4 / 3",
          "caption": "胰臟的腺泡分泌消化液，經導管進腸道；胰島是內分泌部分，激素進入血液，不經胰管送到腸腔。",
          "highlightNums": [
            "5",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "α細胞",
              "func": "胰島細胞"
            },
            {
              "num": "2",
              "name": "β細胞",
              "func": "胰島細胞"
            },
            {
              "num": "3",
              "name": "δ細胞",
              "func": "胰島細胞"
            },
            {
              "num": "4",
              "name": "F細胞",
              "func": "胰島細胞"
            },
            {
              "num": "5",
              "name": "腺泡",
              "func": "外分泌部分"
            },
            {
              "num": "6",
              "name": "血液",
              "func": "胰島激素的去處"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L2-p1"
        },
        {
          "id": "p2",
          "btnText": "α與β",
          "img": "figures/pancreatic-islets-01.svg",
          "ratio": "4 / 3",
          "caption": "α細胞分泌升糖素，使血糖上升；β細胞分泌胰島素，使血糖下降。兩者以相反方向調節血糖。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "α細胞",
              "func": "胰島細胞"
            },
            {
              "num": "2",
              "name": "β細胞",
              "func": "胰島細胞"
            },
            {
              "num": "3",
              "name": "δ細胞",
              "func": "胰島細胞"
            },
            {
              "num": "4",
              "name": "F細胞",
              "func": "胰島細胞"
            },
            {
              "num": "5",
              "name": "腺泡",
              "func": "外分泌部分"
            },
            {
              "num": "6",
              "name": "血液",
              "func": "胰島激素的去處"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L2-p2"
        },
        {
          "id": "p3",
          "btnText": "δ與F",
          "img": "figures/pancreatic-islets-01.svg",
          "ratio": "4 / 3",
          "caption": "δ細胞分泌體制素，可抑制胰島素與升糖素；F細胞分泌胰多肽，功能不完全明確。腺泡不是第五種胰島細胞。",
          "highlightNums": [
            "3",
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "α細胞",
              "func": "胰島細胞"
            },
            {
              "num": "2",
              "name": "β細胞",
              "func": "胰島細胞"
            },
            {
              "num": "3",
              "name": "δ細胞",
              "func": "胰島細胞"
            },
            {
              "num": "4",
              "name": "F細胞",
              "func": "胰島細胞"
            },
            {
              "num": "5",
              "name": "腺泡",
              "func": "外分泌部分"
            },
            {
              "num": "6",
              "name": "血液",
              "func": "胰島激素的去處"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L2-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "胰島分泌的激素如何到達作用部位？",
          "options": [
            {
              "id": "o0",
              "text": "進入血液"
            },
            {
              "id": "o1",
              "text": "經胰管送入腸道"
            },
            {
              "id": "o2",
              "text": "由腺泡混入消化液"
            },
            {
              "id": "o3",
              "text": "留在胰島內，不離開胰臟"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "胰島激素進血液，不經胰管送入腸腔；胰管輸送的是腺泡的消化液。",
          "hint": "內分泌和外分泌走的路不同。",
          "feedbackCorrect": "胰島激素進血液，不經胰管送入腸腔；胰管輸送的是腺泡的消化液。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreatic-islets-level-2-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "圖中哪一個編號的細胞分泌升糖素？",
          "options": [
            {
              "id": "o0",
              "text": "1"
            },
            {
              "id": "o1",
              "text": "2"
            },
            {
              "id": "o2",
              "text": "3"
            },
            {
              "id": "o3",
              "text": "4"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "α細胞（1）分泌升糖素，β細胞（2）分泌胰島素，δ細胞（3）分泌體制素。",
          "hint": "升糖素和胰島素來自不同細胞。",
          "feedbackCorrect": "α細胞（1）分泌升糖素，β細胞（2）分泌胰島素，δ細胞（3）分泌體制素。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "pancreatic-islets-level-2-2",
          "quizFigure": {
            "img": "figures/pancreatic-islets-01.svg",
            "ratio": "4 / 3",
            "legendMode": "none"
          }
        }
      ]
    },
    {
      "id": "L3",
      "title": "胰島素：吃飽之後",
      "summary": "高血糖、胺基酸與腸胃激素促進胰島素分泌，腎上腺素與正腎上腺素抑制；胰島素促細胞攝糖與合成，抑制糖質新生與脂解，使血糖下降。",
      "items": "高血糖、胺基酸與腸胃激素促進胰島素分泌，腎上腺素與正腎上腺素抑制；胰島素促細胞攝糖與合成，抑制糖質新生與脂解，使血糖下降。",
      "states": [
        {
          "id": "p1",
          "btnText": "誰叫β細胞分泌",
          "img": "figures/pancreatic-islets-02.svg",
          "ratio": "4 / 3",
          "caption": "高血糖、胺基酸與腸胃激素都促進胰島素分泌：胃泌素、胃抑素、膽囊收縮素（CCK）、胰泌素把小腸接到食糜的訊息傳給胰島；副交感神經（乙醯膽鹼）也促進。腎上腺素、正腎上腺素則抑制胰島素分泌。",
          "highlightNums": [
            "1",
            "2",
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "β細胞",
              "func": "分泌胰島素"
            },
            {
              "num": "2",
              "name": "血糖",
              "func": "刺激因子"
            },
            {
              "num": "3",
              "name": "胺基酸",
              "func": "刺激因子"
            },
            {
              "num": "4",
              "name": "腸胃激素",
              "func": "刺激因子"
            },
            {
              "num": "5",
              "name": "肌肉與脂肪細胞",
              "func": "攝糖"
            },
            {
              "num": "6",
              "name": "肝臟",
              "func": "肝糖與糖質新生"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L3-p1"
        },
        {
          "id": "p2",
          "btnText": "把糖收起來",
          "img": "figures/pancreatic-islets-02.svg",
          "ratio": "4 / 3",
          "caption": "胰島素增加細胞膜上的葡萄糖轉運體，促進肌肉與脂肪細胞攝糖；也促進肝糖、蛋白與脂肪合成，並抑制糖質新生與脂解，使血糖下降。攝糖與合成要分開看。",
          "highlightNums": [
            "5",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "β細胞",
              "func": "分泌胰島素"
            },
            {
              "num": "2",
              "name": "血糖",
              "func": "刺激因子"
            },
            {
              "num": "3",
              "name": "胺基酸",
              "func": "刺激因子"
            },
            {
              "num": "4",
              "name": "腸胃激素",
              "func": "刺激因子"
            },
            {
              "num": "5",
              "name": "肌肉與脂肪細胞",
              "func": "攝糖"
            },
            {
              "num": "6",
              "name": "肝臟",
              "func": "肝糖與糖質新生"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L3-p2"
        },
        {
          "id": "p3",
          "btnText": "作用有快慢",
          "img": "figures/pancreatic-islets-02.svg",
          "ratio": "4 / 3",
          "caption": "胰島素的作用有快慢：以秒計，增加葡萄糖運入細胞；以分計，促進蛋白質合成、肝糖生成並抑制糖質新生；以小時計，增加脂質合成。",
          "highlightNums": [
            "5",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "β細胞",
              "func": "分泌胰島素"
            },
            {
              "num": "2",
              "name": "血糖",
              "func": "刺激因子"
            },
            {
              "num": "3",
              "name": "胺基酸",
              "func": "刺激因子"
            },
            {
              "num": "4",
              "name": "腸胃激素",
              "func": "刺激因子"
            },
            {
              "num": "5",
              "name": "肌肉與脂肪細胞",
              "func": "攝糖"
            },
            {
              "num": "6",
              "name": "肝臟",
              "func": "肝糖與糖質新生"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L3-p3"
        },
        {
          "id": "p4",
          "btnText": "不是每個細胞都靠它",
          "img": "figures/pancreatic-islets-02.svg",
          "ratio": "4 / 3",
          "caption": "腦、紅血球等細胞攝糖不直接依賴胰島素促進。胰島素由β細胞分泌，前胰島素裂解成胰島素與C段胜肽。",
          "highlightNums": [
            "1",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "β細胞",
              "func": "分泌胰島素"
            },
            {
              "num": "2",
              "name": "血糖",
              "func": "刺激因子"
            },
            {
              "num": "3",
              "name": "胺基酸",
              "func": "刺激因子"
            },
            {
              "num": "4",
              "name": "腸胃激素",
              "func": "刺激因子"
            },
            {
              "num": "5",
              "name": "肌肉與脂肪細胞",
              "func": "攝糖"
            },
            {
              "num": "6",
              "name": "肝臟",
              "func": "肝糖與糖質新生"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L3-p4"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "下列哪一組因子都能促進胰島素分泌？",
          "options": [
            {
              "id": "o0",
              "text": "高血糖、胺基酸、腸胃激素"
            },
            {
              "id": "o1",
              "text": "低血糖、空腹、胺基酸"
            },
            {
              "id": "o2",
              "text": "低血糖、體制素、空腹"
            },
            {
              "id": "o3",
              "text": "高血糖、空腹、體制素"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "高血糖、胺基酸與腸胃激素可促胰島素分泌；空腹與低血糖則促升糖素分泌。",
          "hint": "想想吃完一餐後血中多了什麼。",
          "feedbackCorrect": "高血糖、胺基酸與腸胃激素可促胰島素分泌；空腹與低血糖則促升糖素分泌。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreatic-islets-level-3-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "胰島素對肝臟糖質新生的作用是？",
          "options": [
            {
              "id": "o0",
              "text": "抑制"
            },
            {
              "id": "o1",
              "text": "促進"
            },
            {
              "id": "o2",
              "text": "沒有影響"
            },
            {
              "id": "o3",
              "text": "先促進後抑制"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "胰島素促肝糖與蛋白合成，抑制糖質新生及脂解。",
          "hint": "胰島素的方向是讓血糖下降。",
          "feedbackCorrect": "胰島素促肝糖與蛋白合成，抑制糖質新生及脂解。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreatic-islets-level-3-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "胰島素的作用中，哪一項最快出現（以秒計）？",
          "options": [
            {
              "id": "o0",
              "text": "增加葡萄糖運入細胞"
            },
            {
              "id": "o1",
              "text": "增加脂質合成"
            },
            {
              "id": "o2",
              "text": "促進蛋白質合成"
            },
            {
              "id": "o3",
              "text": "抑制糖質新生"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "最快（以秒計）是增加葡萄糖運入細胞；以分計是蛋白質合成、肝糖生成與抑制糖質新生；以小時計是增加脂質合成。",
          "hint": "想想哪一種作用不需要先合成新的分子。",
          "feedbackCorrect": "最快（以秒計）是增加葡萄糖運入細胞；以分計是蛋白質合成、肝糖生成與抑制糖質新生；以小時計是增加脂質合成。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreatic-islets-level-3-3",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "副交感神經（乙醯膽鹼）對胰島素分泌的影響是？",
          "options": [
            {
              "id": "o0",
              "text": "促進"
            },
            {
              "id": "o1",
              "text": "抑制"
            },
            {
              "id": "o2",
              "text": "沒有影響"
            },
            {
              "id": "o3",
              "text": "只影響升糖素"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "副交感神經（乙醯膽鹼）可促進胰島素分泌。",
          "hint": "",
          "feedbackCorrect": "副交感神經（乙醯膽鹼）可促進胰島素分泌。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreatic-islets-level-3-4",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L4",
      "title": "升糖素與血糖的回饋",
      "summary": "空腹時升糖素讓肝臟釋出葡萄糖；血糖一升一降靠負回饋，低血糖時還有多種激素一起救援。",
      "states": [
        {
          "id": "p1",
          "btnText": "禁食時出場",
          "img": "figures/pancreatic-islets-03.svg",
          "ratio": "4 / 3",
          "caption": "禁食、低血糖及胺基酸刺激α細胞分泌升糖素；高血糖、胰島素與體制素則抑制升糖素分泌。",
          "highlightNums": [
            "1",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "α細胞",
              "func": "分泌升糖素"
            },
            {
              "num": "2",
              "name": "肝臟",
              "func": "肝糖儲存處"
            },
            {
              "num": "3",
              "name": "骨骼肌",
              "func": "肝糖儲存處"
            },
            {
              "num": "4",
              "name": "脂肪組織",
              "func": "脂解"
            },
            {
              "num": "5",
              "name": "血糖",
              "func": "對照用"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L4-p1"
        },
        {
          "id": "p2",
          "btnText": "作用在肝",
          "img": "figures/pancreatic-islets-03.svg",
          "ratio": "4 / 3",
          "caption": "升糖素促進肝糖分解及肝糖質新生，讓肝臟釋出葡萄糖、血糖上升，也促進脂解。",
          "highlightNums": [
            "2",
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "α細胞",
              "func": "分泌升糖素"
            },
            {
              "num": "2",
              "name": "肝臟",
              "func": "肝糖儲存處"
            },
            {
              "num": "3",
              "name": "骨骼肌",
              "func": "肝糖儲存處"
            },
            {
              "num": "4",
              "name": "脂肪組織",
              "func": "脂解"
            },
            {
              "num": "5",
              "name": "血糖",
              "func": "對照用"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L4-p2"
        },
        {
          "id": "p3",
          "btnText": "骨骼肌不歸它管",
          "img": "figures/pancreatic-islets-03.svg",
          "ratio": "4 / 3",
          "caption": "升糖素不促進骨骼肌的肝糖分解。肝臟與骨骼肌的肝糖不是同一個作用標的。",
          "highlightNums": [
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "α細胞",
              "func": "分泌升糖素"
            },
            {
              "num": "2",
              "name": "肝臟",
              "func": "肝糖儲存處"
            },
            {
              "num": "3",
              "name": "骨骼肌",
              "func": "肝糖儲存處"
            },
            {
              "num": "4",
              "name": "脂肪組織",
              "func": "脂解"
            },
            {
              "num": "5",
              "name": "血糖",
              "func": "對照用"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L4-p3"
        },
        {
          "id": "p4",
          "btnText": "一升一降",
          "img": "figures/pancreatic-islets-04.svg",
          "ratio": "4 / 3",
          "caption": "高血糖促胰島素，空腹或低血糖促升糖素，使血糖朝恆定方向回復，這是負回饋。肝糖生成和糖質新生名稱相近，是不同路徑。",
          "highlightNums": [
            "1",
            "2",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "胰島素",
              "func": "β細胞"
            },
            {
              "num": "2",
              "name": "升糖素",
              "func": "α細胞"
            },
            {
              "num": "3",
              "name": "兒茶酚胺",
              "func": "腎上腺髓質"
            },
            {
              "num": "4",
              "name": "生長激素",
              "func": "腦下垂體前葉"
            },
            {
              "num": "5",
              "name": "皮質醇",
              "func": "腎上腺皮質"
            },
            {
              "num": "6",
              "name": "血糖恆定",
              "func": "對照用"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L4-p4"
        },
        {
          "id": "p5",
          "btnText": "低血糖的救兵",
          "img": "figures/pancreatic-islets-04.svg",
          "ratio": "4 / 3",
          "caption": "低血糖時，升糖素、腎上腺素、正腎上腺素、生長激素與皮質醇分泌增加，從不同路徑共同支持血糖回升。甲狀腺素也能刺激糖質新生。",
          "highlightNums": [
            "2",
            "3",
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "胰島素",
              "func": "β細胞"
            },
            {
              "num": "2",
              "name": "升糖素",
              "func": "α細胞"
            },
            {
              "num": "3",
              "name": "兒茶酚胺",
              "func": "腎上腺髓質"
            },
            {
              "num": "4",
              "name": "生長激素",
              "func": "腦下垂體前葉"
            },
            {
              "num": "5",
              "name": "皮質醇",
              "func": "腎上腺皮質"
            },
            {
              "num": "6",
              "name": "血糖恆定",
              "func": "對照用"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L4-p5"
        },
        {
          "id": "p6",
          "btnText": "救兵各走各的路",
          "img": "figures/pancreatic-islets-04.svg",
          "ratio": "4 / 3",
          "caption": "升糖素促肝糖分解與糖質新生；兒茶酚胺動員糖與脂肪；生長激素（GH）增加肝臟糖質新生，也減少攝糖、促脂解；糖皮素讓蛋白異化，供糖質新生。醛固酮則主要調節電解質與細胞外液。",
          "highlightNums": [
            "2",
            "3",
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "胰島素",
              "func": "β細胞"
            },
            {
              "num": "2",
              "name": "升糖素",
              "func": "α細胞"
            },
            {
              "num": "3",
              "name": "兒茶酚胺",
              "func": "腎上腺髓質"
            },
            {
              "num": "4",
              "name": "生長激素",
              "func": "腦下垂體前葉"
            },
            {
              "num": "5",
              "name": "皮質醇",
              "func": "腎上腺皮質"
            },
            {
              "num": "6",
              "name": "血糖恆定",
              "func": "對照用"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L4-p6"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "升糖素會刺激哪一個器官進行肝糖分解？",
          "options": [
            {
              "id": "o0",
              "text": "肝臟"
            },
            {
              "id": "o1",
              "text": "骨骼肌"
            },
            {
              "id": "o2",
              "text": "腦"
            },
            {
              "id": "o3",
              "text": "脂肪組織"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "升糖素促肝臟肝糖分解；它不促進骨骼肌肝糖分解。",
          "hint": "哪個器官能把葡萄糖釋放回血液？",
          "feedbackCorrect": "升糖素促肝臟肝糖分解；它不促進骨骼肌肝糖分解。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreatic-islets-level-4-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "圖中哪一個編號的肝糖，升糖素不會促進其分解？",
          "options": [
            {
              "id": "o0",
              "text": "3"
            },
            {
              "id": "o1",
              "text": "2"
            },
            {
              "id": "o2",
              "text": "4"
            },
            {
              "id": "o3",
              "text": "1"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "升糖素不促進骨骼肌（3）的肝糖分解，只作用於肝臟（2）的肝糖。",
          "hint": "兩個儲存肝糖的器官，只有一個是升糖素的標的。",
          "feedbackCorrect": "升糖素不促進骨骼肌（3）的肝糖分解，只作用於肝臟（2）的肝糖。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "pancreatic-islets-level-4-2",
          "quizFigure": {
            "img": "figures/pancreatic-islets-03-quiz.svg",
            "ratio": "4 / 3",
            "legendMode": "none"
          }
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "沒吃早餐，血糖仍維持在正常範圍。下列哪一種激素有幫助？",
          "options": [
            {
              "id": "o0",
              "text": "腎上腺素"
            },
            {
              "id": "o1",
              "text": "胰島素"
            },
            {
              "id": "o2",
              "text": "體制素"
            },
            {
              "id": "o3",
              "text": "胃抑素"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "低血糖會使腎上腺素等反調節激素分泌增加，支持血糖回升。",
          "hint": "找會讓血糖上升的激素。",
          "feedbackCorrect": "低血糖會使腎上腺素等反調節激素分泌增加，支持血糖回升。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreatic-islets-level-4-3",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "血糖升高時，下列哪一項反應不會發生？",
          "options": [
            {
              "id": "o0",
              "text": "肝糖分解增加"
            },
            {
              "id": "o1",
              "text": "胰島素分泌增加"
            },
            {
              "id": "o2",
              "text": "升糖素分泌減少"
            },
            {
              "id": "o3",
              "text": "細胞攝糖增加"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "高血糖促胰島素、抑制升糖素，胰島素促細胞攝糖並促肝糖生成；肝糖分解是升糖素的作用。",
          "hint": "血糖高時，身體要把糖存起來還是放出來？",
          "feedbackCorrect": "高血糖促胰島素、抑制升糖素，胰島素促細胞攝糖並促肝糖生成；肝糖分解是升糖素的作用。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreatic-islets-level-4-4",
          "quizNoFigure": true
        }
      ],
      "items": "空腹時升糖素讓肝臟釋出葡萄糖；血糖一升一降靠負回饋，低血糖時還有多種激素一起救援。"
    },
    {
      "id": "L5",
      "title": "松果腺與褪黑素",
      "summary": "松果腺在第三腦室頂部，由血清胺合成褪黑素，分泌夜高晝低；光訊息經視交叉上核與交感路徑抑制分泌。",
      "items": "松果腺在第三腦室頂部，由血清胺合成褪黑素，分泌夜高晝低；光訊息經視交叉上核與交感路徑抑制分泌。",
      "states": [
        {
          "id": "p1",
          "btnText": "第三腦室頂部",
          "img": "figures/pancreatic-islets-05.svg",
          "ratio": "4 / 3",
          "caption": "松果腺屬於上視丘（位於視丘後上方），在第三腦室頂部，含松果腺細胞與神經膠細胞。青春期後鈣化可形成腦砂，腦砂不是分泌細胞。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "松果腺",
              "func": "分泌褪黑素"
            },
            {
              "num": "2",
              "name": "第三腦室",
              "func": "對照用"
            },
            {
              "num": "3",
              "name": "視交叉上核",
              "func": "接收光訊息"
            },
            {
              "num": "4",
              "name": "視網膜",
              "func": "接收光"
            },
            {
              "num": "5",
              "name": "上頸神經節",
              "func": "交感路徑"
            },
            {
              "num": "6",
              "name": "室旁核",
              "func": "中繼"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L5-p1"
        },
        {
          "id": "p2",
          "btnText": "夜高晝低",
          "img": "figures/pancreatic-islets-05.svg",
          "ratio": "4 / 3",
          "caption": "松果腺細胞由血清胺合成褪黑素，分泌量夜高晝低，參與日夜節律同步，也和時差不適有關。",
          "highlightNums": [
            "1"
          ],
          "legends": [
            {
              "num": "1",
              "name": "松果腺",
              "func": "分泌褪黑素"
            },
            {
              "num": "2",
              "name": "第三腦室",
              "func": "對照用"
            },
            {
              "num": "3",
              "name": "視交叉上核",
              "func": "接收光訊息"
            },
            {
              "num": "4",
              "name": "視網膜",
              "func": "接收光"
            },
            {
              "num": "5",
              "name": "上頸神經節",
              "func": "交感路徑"
            },
            {
              "num": "6",
              "name": "室旁核",
              "func": "中繼"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L5-p2"
        },
        {
          "id": "p3",
          "btnText": "光照怎麼傳過去",
          "img": "figures/pancreatic-islets-05.svg",
          "ratio": "4 / 3",
          "caption": "光訊息經視網膜、視交叉上核、室旁核，再由交感纖維經上頸神經節到松果腺，產生抑制褪黑素的光照效應。",
          "highlightNums": [
            "4",
            "3",
            "6",
            "5",
            "1"
          ],
          "legends": [
            {
              "num": "1",
              "name": "松果腺",
              "func": "分泌褪黑素"
            },
            {
              "num": "2",
              "name": "第三腦室",
              "func": "對照用"
            },
            {
              "num": "3",
              "name": "視交叉上核",
              "func": "接收光訊息"
            },
            {
              "num": "4",
              "name": "視網膜",
              "func": "接收光"
            },
            {
              "num": "5",
              "name": "上頸神經節",
              "func": "交感路徑"
            },
            {
              "num": "6",
              "name": "室旁核",
              "func": "中繼"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L5-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "褪黑素由哪裡分泌？",
          "options": [
            {
              "id": "o0",
              "text": "松果腺細胞"
            },
            {
              "id": "o1",
              "text": "松果腺內的腦砂"
            },
            {
              "id": "o2",
              "text": "視交叉上核"
            },
            {
              "id": "o3",
              "text": "腦下垂體前葉"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "松果腺細胞由血清胺合成褪黑素；腦砂是鈣化堆積，不是分泌細胞。",
          "hint": "腦砂是什麼形成的？",
          "feedbackCorrect": "松果腺細胞由血清胺合成褪黑素；腦砂是鈣化堆積，不是分泌細胞。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreatic-islets-level-5-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "圖中哪一個編號是接收光訊息、再往松果腺傳的視交叉上核？",
          "options": [
            {
              "id": "o0",
              "text": "3"
            },
            {
              "id": "o1",
              "text": "6"
            },
            {
              "id": "o2",
              "text": "5"
            },
            {
              "id": "o3",
              "text": "1"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "光訊息經視網膜（4）到視交叉上核（3），再經室旁核（6）與上頸神經節（5）到松果腺（1）。",
          "hint": "它的名字和視交叉有關。",
          "feedbackCorrect": "光訊息經視網膜（4）到視交叉上核（3），再經室旁核（6）與上頸神經節（5）到松果腺（1）。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "pancreatic-islets-level-5-2",
          "quizFigure": {
            "img": "figures/pancreatic-islets-05-quiz.svg",
            "ratio": "4 / 3",
            "legendMode": "none"
          }
        }
      ]
    },
    {
      "id": "L6",
      "title": "第六關：胰島素過多或缺乏的對照",
      "summary": "胰島素過多可致低血糖，缺乏可致高血糖與糖尿病；缺乏時脂解與酮體增加，可形成代謝性酸中毒並刺激呼吸。",
      "items": "胰島素過多可致低血糖，缺乏可致高血糖與糖尿病；缺乏時脂解與酮體增加，可形成代謝性酸中毒並刺激呼吸。",
      "states": [
        {
          "id": "p1",
          "btnText": "過多與缺乏",
          "img": "figures/pancreatic-islets-06.svg",
          "ratio": "4 / 3",
          "caption": "胰島素過多可造成低血糖；胰島素缺乏則造成高血糖與糖尿病。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "胰島素過多",
              "func": "對照用"
            },
            {
              "num": "2",
              "name": "胰島素缺乏",
              "func": "對照用"
            },
            {
              "num": "3",
              "name": "脂肪組織",
              "func": "脂解"
            },
            {
              "num": "4",
              "name": "酮體",
              "func": "脂肪異化產物"
            },
            {
              "num": "5",
              "name": "血液酸鹼",
              "func": "對照用"
            },
            {
              "num": "6",
              "name": "呼吸",
              "func": "代償"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L6-p1"
        },
        {
          "id": "p2",
          "btnText": "缺乏時的酮體",
          "img": "figures/pancreatic-islets-06.svg",
          "ratio": "4 / 3",
          "caption": "胰島素缺乏時葡萄糖利用不足，脂解使游離脂肪酸增加，酮體生成增加，可形成代謝性酸中毒；蛋白質異化也增加，血中胺基酸上升。",
          "highlightNums": [
            "2",
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "胰島素過多",
              "func": "對照用"
            },
            {
              "num": "2",
              "name": "胰島素缺乏",
              "func": "對照用"
            },
            {
              "num": "3",
              "name": "脂肪組織",
              "func": "脂解"
            },
            {
              "num": "4",
              "name": "酮體",
              "func": "脂肪異化產物"
            },
            {
              "num": "5",
              "name": "血液酸鹼",
              "func": "對照用"
            },
            {
              "num": "6",
              "name": "呼吸",
              "func": "代償"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L6-p2"
        },
        {
          "id": "p3",
          "btnText": "呼吸來幫忙",
          "img": "figures/pancreatic-islets-06.svg",
          "ratio": "4 / 3",
          "caption": "血液變酸會刺激呼吸，增加CO₂排出來代償。這是代謝性酸中毒，不能改叫呼吸性酸中毒；高血糖也不代表細胞有充分利用葡萄糖。",
          "highlightNums": [
            "5",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "胰島素過多",
              "func": "對照用"
            },
            {
              "num": "2",
              "name": "胰島素缺乏",
              "func": "對照用"
            },
            {
              "num": "3",
              "name": "脂肪組織",
              "func": "脂解"
            },
            {
              "num": "4",
              "name": "酮體",
              "func": "脂肪異化產物"
            },
            {
              "num": "5",
              "name": "血液酸鹼",
              "func": "對照用"
            },
            {
              "num": "6",
              "name": "呼吸",
              "func": "代償"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreatic-islets-node-L6-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "胰島素分泌過多時，最可能出現下列何者？",
          "options": [
            {
              "id": "o0",
              "text": "低血糖"
            },
            {
              "id": "o1",
              "text": "高血糖"
            },
            {
              "id": "o2",
              "text": "酮體增加"
            },
            {
              "id": "o3",
              "text": "代謝性酸中毒"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "胰島素過多可致低血糖；缺乏才會高血糖與糖尿病。",
          "hint": "回想胰島素和升糖素的分工。",
          "feedbackCorrect": "胰島素過多可致低血糖；缺乏才會高血糖與糖尿病。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreatic-islets-level-6-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "糖尿病酮酸中毒時，呼吸最可能如何變化？",
          "options": [
            {
              "id": "o0",
              "text": "加快，增加CO₂排出"
            },
            {
              "id": "o1",
              "text": "減慢，保留CO₂"
            },
            {
              "id": "o2",
              "text": "不變"
            },
            {
              "id": "o3",
              "text": "停止"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "血液變酸刺激呼吸、增加CO₂排出以代償。",
          "hint": "想想血液變酸時，身體可用哪個器官代償。",
          "feedbackCorrect": "血液變酸刺激呼吸、增加CO₂排出以代償。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreatic-islets-level-6-2",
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
    "finish": "胰島素與升糖素一降一升，低血糖還有救兵；褪黑素則跟著光暗走。"
  },
  "ending": {
    "prompt": "重點整理",
    "steps": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "胰島中分泌胰島素的是哪一種細胞？",
        "options": [
          {
            "id": "o0",
            "text": "β細胞"
          },
          {
            "id": "o1",
            "text": "α細胞"
          },
          {
            "id": "o2",
            "text": "δ細胞"
          },
          {
            "id": "o3",
            "text": "F細胞"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "β細胞分泌胰島素，α細胞分泌升糖素。",
        "hint": "",
        "feedbackCorrect": "β細胞分泌胰島素，α細胞分泌升糖素。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-ending-1",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "褪黑素的分泌量在一天中如何變化？",
        "options": [
          {
            "id": "o0",
            "text": "夜高晝低"
          },
          {
            "id": "o1",
            "text": "晝高夜低"
          },
          {
            "id": "o2",
            "text": "整天不變"
          },
          {
            "id": "o3",
            "text": "只在中午分泌"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "褪黑素分泌呈夜高晝低的日變節律。",
        "hint": "",
        "feedbackCorrect": "褪黑素分泌呈夜高晝低的日變節律。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-ending-2",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "胰島素與升糖素調節血糖的方向是？",
        "options": [
          {
            "id": "o0",
            "text": "相反"
          },
          {
            "id": "o1",
            "text": "相同"
          },
          {
            "id": "o2",
            "text": "都使血糖上升"
          },
          {
            "id": "o3",
            "text": "都使血糖下降"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胰島素與升糖素以相反方向調節血糖。",
        "hint": "",
        "feedbackCorrect": "胰島素與升糖素以相反方向調節血糖。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-ending-3",
        "quizNoFigure": true
      }
    ],
    "completeMessage": "胰島的分工、血糖的回饋與褪黑素的節律都接起來了。"
  },
  "truefalse": [
    {
      "id": "pancreatic-islets-tf-1",
      "statement": "褪黑素由松果腺的腦砂分泌。",
      "answer": false,
      "feedback": "褪黑素由松果腺細胞合成；腦砂是鈣化堆積。",
      "template": "choice",
      "mode": "single",
      "prompt": "褪黑素由松果腺的腦砂分泌。",
      "feedbackWrong": "褪黑素由松果腺細胞合成；腦砂是鈣化堆積。",
      "feedbackCorrect": "褪黑素由松果腺細胞合成；腦砂是鈣化堆積。",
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
      "id": "pancreatic-islets-tf-2",
      "statement": "升糖素會促進骨骼肌的肝糖分解。",
      "answer": false,
      "feedback": "升糖素不促進骨骼肌肝糖分解，作用標的是肝臟。",
      "template": "choice",
      "mode": "single",
      "prompt": "升糖素會促進骨骼肌的肝糖分解。",
      "feedbackWrong": "升糖素不促進骨骼肌肝糖分解，作用標的是肝臟。",
      "feedbackCorrect": "升糖素不促進骨骼肌肝糖分解，作用標的是肝臟。",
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
      "id": "pancreatic-islets-tf-3",
      "statement": "胰島激素經胰管送入腸腔。",
      "answer": false,
      "feedback": "胰島激素進入血液；胰管輸送的是外分泌液。",
      "template": "choice",
      "mode": "single",
      "prompt": "胰島激素經胰管送入腸腔。",
      "feedbackWrong": "胰島激素進入血液；胰管輸送的是外分泌液。",
      "feedbackCorrect": "胰島激素進入血液；胰管輸送的是外分泌液。",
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
        "prompt": "胰島中分泌體制素的是哪一種細胞？",
        "options": [
          {
            "id": "o0",
            "text": "δ細胞"
          },
          {
            "id": "o1",
            "text": "α細胞"
          },
          {
            "id": "o2",
            "text": "β細胞"
          },
          {
            "id": "o3",
            "text": "F細胞"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "δ細胞分泌體制素；δ細胞不是β細胞。",
        "hint": "",
        "feedbackCorrect": "δ細胞分泌體制素；δ細胞不是β細胞。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-foundation-q01",
        "quizNoFigure": true,
        "revisitLevel": "L2",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "前胰島素裂解後，會產生胰島素與下列何者？",
        "options": [
          {
            "id": "o0",
            "text": "C段胜肽"
          },
          {
            "id": "o1",
            "text": "升糖素"
          },
          {
            "id": "o2",
            "text": "體制素"
          },
          {
            "id": "o3",
            "text": "胰多肽"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "前胰島素裂解成胰島素與C段胜肽。",
        "hint": "",
        "feedbackCorrect": "前胰島素裂解成胰島素與C段胜肽。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-foundation-q02",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "升糖素由哪一種細胞分泌？",
        "options": [
          {
            "id": "o0",
            "text": "α細胞"
          },
          {
            "id": "o1",
            "text": "β細胞"
          },
          {
            "id": "o2",
            "text": "δ細胞"
          },
          {
            "id": "o3",
            "text": "腺泡細胞"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "升糖素由胰島α細胞分泌。",
        "hint": "",
        "feedbackCorrect": "升糖素由胰島α細胞分泌。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-foundation-q03",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "低血糖時，下列哪一種激素不會增加分泌來幫助血糖回升？",
        "options": [
          {
            "id": "o0",
            "text": "胰島素"
          },
          {
            "id": "o1",
            "text": "皮質醇"
          },
          {
            "id": "o2",
            "text": "生長激素"
          },
          {
            "id": "o3",
            "text": "腎上腺素"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "低血糖代償激素為腎上腺素、正腎上腺素、升糖素、生長激素與皮質醇；胰島素使血糖下降。",
        "hint": "",
        "feedbackCorrect": "低血糖代償激素為腎上腺素、正腎上腺素、升糖素、生長激素與皮質醇；胰島素使血糖下降。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-foundation-q04",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "松果腺位於何處？",
        "options": [
          {
            "id": "o0",
            "text": "第三腦室頂部"
          },
          {
            "id": "o1",
            "text": "第三腦室底部"
          },
          {
            "id": "o2",
            "text": "視交叉上核旁"
          },
          {
            "id": "o3",
            "text": "上頸神經節內"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "松果腺位於第三腦室頂部。",
        "hint": "",
        "feedbackCorrect": "松果腺位於第三腦室頂部。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-foundation-q05",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "胰島素缺乏時，血糖通常如何？",
        "options": [
          {
            "id": "o0",
            "text": "升高"
          },
          {
            "id": "o1",
            "text": "降低"
          },
          {
            "id": "o2",
            "text": "不變"
          },
          {
            "id": "o3",
            "text": "先降後升"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胰島素缺乏可致高血糖與糖尿病。",
        "hint": "",
        "feedbackCorrect": "胰島素缺乏可致高血糖與糖尿病。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-foundation-q06",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 45
      }
    ],
    "case": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "研究者在胰島中找到一種能同時抑制胰島素與升糖素分泌的細胞。它是圖中哪一個編號？",
        "options": [
          {
            "id": "o0",
            "text": "3"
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
            "text": "4"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "δ細胞（3）分泌體制素，可抑制胰島素與升糖素。",
        "hint": "",
        "feedbackCorrect": "δ細胞（3）分泌體制素，可抑制胰島素與升糖素。",
        "bankEligible": false,
        "quizImgState": null,
        "id": "pancreatic-islets-case-q01",
        "quizFigure": {
          "img": "figures/pancreatic-islets-01.svg",
          "ratio": "4 / 3",
          "legendMode": "none"
        },
        "revisitLevel": "L2",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "小美吃了一餐高蛋白、低碳水化合物的食物，胰島素分泌增加，卻沒有低血糖。最可能的原因是？",
        "options": [
          {
            "id": "o0",
            "text": "胺基酸同時刺激升糖素分泌"
          },
          {
            "id": "o1",
            "text": "胺基酸阻止胰島素作用"
          },
          {
            "id": "o2",
            "text": "胰島素無法進入血液"
          },
          {
            "id": "o3",
            "text": "體制素增加使血糖上升"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胺基酸既能促胰島素，也能刺激升糖素分泌，兩者方向相反，血糖不致過低。",
        "hint": "",
        "feedbackCorrect": "胺基酸既能促胰島素，也能刺激升糖素分泌，兩者方向相反，血糖不致過低。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-case-q02",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "禁食初期、肝臟仍有肝糖時，升糖素對肝臟的直接作用最可能是下列何者？",
        "options": [
          {
            "id": "o0",
            "text": "促進肝糖分解，也促進糖質新生"
          },
          {
            "id": "o1",
            "text": "抑制肝糖分解，促進糖質新生"
          },
          {
            "id": "o2",
            "text": "促進肝糖分解，抑制糖質新生"
          },
          {
            "id": "o3",
            "text": "抑制肝糖分解，也抑制糖質新生"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "升糖素促進肝糖分解及糖質新生，讓肝臟釋出葡萄糖、血糖上升。",
        "hint": "",
        "feedbackCorrect": "升糖素促進肝糖分解及糖質新生，讓肝臟釋出葡萄糖、血糖上升。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-case-q03",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "小傑出國有時差，晚上在明亮的房間滑手機。光照對褪黑素分泌的影響是？",
        "options": [
          {
            "id": "o0",
            "text": "抑制"
          },
          {
            "id": "o1",
            "text": "促進"
          },
          {
            "id": "o2",
            "text": "沒有影響"
          },
          {
            "id": "o3",
            "text": "只在白天才有影響"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "光訊息經視交叉上核與交感路徑到松果腺，產生抑制褪黑素的光照效應。",
        "hint": "",
        "feedbackCorrect": "光訊息經視交叉上核與交感路徑到松果腺，產生抑制褪黑素的光照效應。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-case-q04",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "β細胞被破壞的病人，血中游離脂肪酸與酮體增加、血液變酸。下列敘述何者正確？",
        "options": [
          {
            "id": "o0",
            "text": "屬代謝性酸中毒，呼吸會加快代償"
          },
          {
            "id": "o1",
            "text": "屬呼吸性酸中毒"
          },
          {
            "id": "o2",
            "text": "屬代謝性酸中毒，呼吸會減慢以保留CO₂"
          },
          {
            "id": "o3",
            "text": "血糖會偏低"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胰島素缺乏使脂解與酮體增加，形成代謝性酸中毒；血液變酸刺激呼吸、增加CO₂排出。",
        "hint": "",
        "feedbackCorrect": "胰島素缺乏使脂解與酮體增加，形成代謝性酸中毒；血液變酸刺激呼吸、增加CO₂排出。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreatic-islets-case-q05",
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
      "pancreatic-islets-node-L1-text",
      "pancreatic-islets-node-L2-p1",
      "pancreatic-islets-node-L2-p2",
      "pancreatic-islets-node-L2-p3",
      "pancreatic-islets-node-L3-p1",
      "pancreatic-islets-node-L3-p2",
      "pancreatic-islets-node-L3-p3",
      "pancreatic-islets-node-L3-p4",
      "pancreatic-islets-node-L4-p1",
      "pancreatic-islets-node-L4-p2",
      "pancreatic-islets-node-L4-p3",
      "pancreatic-islets-node-L4-p4",
      "pancreatic-islets-node-L4-p5",
      "pancreatic-islets-node-L4-p6",
      "pancreatic-islets-node-L5-p1",
      "pancreatic-islets-node-L5-p2",
      "pancreatic-islets-node-L5-p3",
      "pancreatic-islets-node-L6-p1",
      "pancreatic-islets-node-L6-p2",
      "pancreatic-islets-node-L6-p3"
    ],
    "questionIds": {
      "levels": {
        "L1": [
          "pancreatic-islets-level-1-1",
          "pancreatic-islets-level-1-2",
          "pancreatic-islets-level-1-3"
        ],
        "L2": [
          "pancreatic-islets-level-2-1",
          "pancreatic-islets-level-2-2"
        ],
        "L3": [
          "pancreatic-islets-level-3-1",
          "pancreatic-islets-level-3-2",
          "pancreatic-islets-level-3-3",
          "pancreatic-islets-level-3-4"
        ],
        "L4": [
          "pancreatic-islets-level-4-1",
          "pancreatic-islets-level-4-2",
          "pancreatic-islets-level-4-3",
          "pancreatic-islets-level-4-4"
        ],
        "L5": [
          "pancreatic-islets-level-5-1",
          "pancreatic-islets-level-5-2"
        ],
        "L6": [
          "pancreatic-islets-level-6-1",
          "pancreatic-islets-level-6-2"
        ]
      },
      "ending": [
        "pancreatic-islets-ending-1",
        "pancreatic-islets-ending-2",
        "pancreatic-islets-ending-3"
      ],
      "truefalse": [
        "pancreatic-islets-tf-1",
        "pancreatic-islets-tf-2",
        "pancreatic-islets-tf-3"
      ],
      "foundation": [
        "pancreatic-islets-foundation-q01",
        "pancreatic-islets-foundation-q02",
        "pancreatic-islets-foundation-q03",
        "pancreatic-islets-foundation-q04",
        "pancreatic-islets-foundation-q05",
        "pancreatic-islets-foundation-q06"
      ],
      "case": [
        "pancreatic-islets-case-q01",
        "pancreatic-islets-case-q02",
        "pancreatic-islets-case-q03",
        "pancreatic-islets-case-q04",
        "pancreatic-islets-case-q05"
      ]
    },
    "nodeTotal": 20,
    "questionTotal": 34
  }
};
