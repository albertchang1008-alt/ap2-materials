window.MaterialShellContent = {
  "title": "胰臟與胃腸激素",
  "slug": "pancreas-gi-hormones",
  "activityId": "dig-pancreas-gi-hormones-v1",
  "materialVersion": "pancreas-gi-hormones-ag1",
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
    "prompt": "胃把食糜送向小腸，胰臟接著送來消化液。從十二指腸旁的胰頭出發，分清酶、鹼性液與調節訊號各自的角色。"
  },
  "levels": [
    {
      "id": "L1",
      "title": "胰頭、胰尾與胰管",
      "summary": "胰頭位於十二指腸C形彎，胰尾朝向脾；主胰管接向腸道。",
      "kind": "figure",
      "figure": {
        "lesson": "stages/l1.html",
        "stage": "L1"
      }
    },
    {
      "id": "L2",
      "title": "胰酶與導管鹼性液",
      "summary": "腺泡供應消化酶，胰管上皮另分泌HCO3−與水。",
      "kind": "figure",
      "figure": {
        "lesson": "stages/l2.html",
        "stage": "L2"
      }
    },
    {
      "id": "L3",
      "title": "酶原的活化接力",
      "summary": "腸激酶先啟動胰蛋白酶原，胰蛋白酶再活化後續酶原。",
      "items": "腸激酶先啟動胰蛋白酶原，胰蛋白酶再活化後續酶原。",
      "states": [
        {
          "id": "p1",
          "btnText": "先辨前驅物",
          "img": "figures/pancreas-gi-hormones-03.svg",
          "ratio": "待定",
          "caption": "酶原是尚未活化的消化酶前驅物。把未活化與活性形式分開，才能區分分泌位置與實際消化位置，不將分泌直接等同活化。",
          "highlightNums": [
            "1"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝形成活性酶；藍色實線＝啟動活化；綠色箭頭＝接續活化其他酶原"
            },
            {
              "num": "1",
              "name": "胰蛋白酶原",
              "func": "未活化前驅物"
            },
            {
              "num": "2",
              "name": "腸激酶",
              "func": "在小腸啟動活化"
            },
            {
              "num": "3",
              "name": "胰蛋白酶",
              "func": "接著活化其他酶原"
            },
            {
              "num": "4",
              "name": "胰凝乳蛋白酶原",
              "func": "接續被活化"
            },
            {
              "num": "5",
              "name": "胃蛋白酶原",
              "func": "由胃酸活化"
            },
            {
              "num": "6",
              "name": "胃酸",
              "func": "胃酶原的活化者"
            },
            {
              "num": "7",
              "name": "胃蛋白酶",
              "func": "胃酸活化胃蛋白酶原後形成"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreas-gi-hormones-node-L3-p1",
          "src": [
            "zymogen-activation#定義",
            "zymogen-activation#臨床應用"
          ]
        },
        {
          "id": "p2",
          "btnText": "小腸啟動第一步",
          "img": "figures/pancreas-gi-hormones-03.svg",
          "ratio": "待定",
          "caption": "胰蛋白酶原經小腸腸激酶活化成胰蛋白酶，胰蛋白酶再活化胰凝乳蛋白酶原等；腸激酶是這條活化鏈的啟動者。",
          "highlightNums": [
            "1",
            "2",
            "3",
            "4"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝形成活性酶；藍色實線＝啟動活化；綠色箭頭＝接續活化其他酶原"
            },
            {
              "num": "1",
              "name": "胰蛋白酶原",
              "func": "未活化前驅物"
            },
            {
              "num": "2",
              "name": "腸激酶",
              "func": "在小腸啟動活化"
            },
            {
              "num": "3",
              "name": "胰蛋白酶",
              "func": "接著活化其他酶原"
            },
            {
              "num": "4",
              "name": "胰凝乳蛋白酶原",
              "func": "接續被活化"
            },
            {
              "num": "5",
              "name": "胃蛋白酶原",
              "func": "由胃酸活化"
            },
            {
              "num": "6",
              "name": "胃酸",
              "func": "胃酶原的活化者"
            },
            {
              "num": "7",
              "name": "胃蛋白酶",
              "func": "胃酸活化胃蛋白酶原後形成"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreas-gi-hormones-node-L3-p2",
          "src": [
            "zymogen-activation#功能 / 機轉",
            "zymogen-activation#國考重點"
          ]
        },
        {
          "id": "p3",
          "btnText": "別套用胃的規則",
          "img": "figures/pancreas-gi-hormones-03.svg",
          "ratio": "待定",
          "caption": "胃酸（6）活化胃蛋白酶原（5），形成胃蛋白酶（7）。小腸的胰蛋白酶原則由腸激酶啟動。",
          "highlightNums": [
            "1",
            "2",
            "5",
            "6",
            "7"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝形成活性酶；藍色實線＝啟動活化；綠色箭頭＝接續活化其他酶原"
            },
            {
              "num": "1",
              "name": "胰蛋白酶原",
              "func": "未活化前驅物"
            },
            {
              "num": "2",
              "name": "腸激酶",
              "func": "在小腸啟動活化"
            },
            {
              "num": "3",
              "name": "胰蛋白酶",
              "func": "接著活化其他酶原"
            },
            {
              "num": "4",
              "name": "胰凝乳蛋白酶原",
              "func": "接續被活化"
            },
            {
              "num": "5",
              "name": "胃蛋白酶原",
              "func": "由胃酸活化"
            },
            {
              "num": "6",
              "name": "胃酸",
              "func": "胃酶原的活化者"
            },
            {
              "num": "7",
              "name": "胃蛋白酶",
              "func": "胃酸活化胃蛋白酶原後形成"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreas-gi-hormones-node-L3-p3",
          "src": [
            "zymogen-activation#功能 / 機轉",
            "zymogen-activation#容易混淆"
          ]
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "胰蛋白酶原的第一步活化者是何者？",
          "options": [
            {
              "id": "o0",
              "text": "腸激酶"
            },
            {
              "id": "o1",
              "text": "胃酸"
            },
            {
              "id": "o2",
              "text": "膽鹽"
            },
            {
              "id": "o3",
              "text": "胰澱粉酶"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "小腸腸激酶啟動胰蛋白酶原的活化。",
          "hint": "分清胃與小腸的活化者。",
          "feedbackCorrect": "小腸腸激酶啟動胰蛋白酶原的活化。",
          "src": [
            "zymogen-activation#國考重點"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreas-gi-hormones-level-3-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "胰蛋白酶形成後，可接續活化何者？",
          "options": [
            {
              "id": "o0",
              "text": "胰凝乳蛋白酶原"
            },
            {
              "id": "o1",
              "text": "澱粉"
            },
            {
              "id": "o2",
              "text": "膽固醇"
            },
            {
              "id": "o3",
              "text": "HCO3−"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "胰蛋白酶可再活化胰凝乳蛋白酶原等。",
          "hint": "沿活化鏈接下一步。",
          "feedbackCorrect": "胰蛋白酶可再活化胰凝乳蛋白酶原等。",
          "src": [
            "zymogen-activation#功能 / 機轉"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreas-gi-hormones-level-3-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L4",
      "title": "酸刺激與胰泌素",
      "summary": "酸性食糜到小腸後，胰泌素促進富含HCO3−與水的胰液。",
      "items": "酸性食糜到小腸後，胰泌素促進富含HCO3−與水的胰液。",
      "states": [
        {
          "id": "p1",
          "btnText": "先找訊號來源",
          "img": "figures/pancreas-gi-hormones-04.svg",
          "ratio": "待定",
          "caption": "酸性食糜進入小腸後，引起十二指腸與空腸細胞分泌胰泌素。激素來源在小腸，胰臟是它的作用標的之一。",
          "highlightNums": [
            "1",
            "2",
            "3"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝食糜入腸；藍色實線＝泌胰泌素；綠色箭頭＝促鹼液；紅色點線 T 字頭＝抑胃；藍色虛線＝中和"
            },
            {
              "num": "1",
              "name": "酸性食糜",
              "func": "引起胰泌素分泌"
            },
            {
              "num": "2",
              "name": "十二指腸與空腸",
              "func": "胰泌素來源"
            },
            {
              "num": "3",
              "name": "胰泌素",
              "func": "促鹼性胰液"
            },
            {
              "num": "4",
              "name": "HCO3−與水",
              "func": "中和酸性食糜（1）"
            },
            {
              "num": "5",
              "name": "胃酸與胃蠕動",
              "func": "受胰泌素抑制"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreas-gi-hormones-node-L4-p1",
          "src": [
            "secretin#定義",
            "secretin#功能 / 機轉",
            "secretin#容易混淆"
          ]
        },
        {
          "id": "p2",
          "btnText": "增加中和酸的液體",
          "img": "figures/pancreas-gi-hormones-04.svg",
          "ratio": "待定",
          "caption": "胰泌素促進富含HCO3−與水的鹼性胰液，可中和從胃進入十二指腸的酸性食糜；這裡重點是鹼性液，不是大量胰酶。",
          "highlightNums": [
            "1",
            "3",
            "4"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝食糜入腸；藍色實線＝泌胰泌素；綠色箭頭＝促鹼液；紅色點線 T 字頭＝抑胃；藍色虛線＝中和"
            },
            {
              "num": "1",
              "name": "酸性食糜",
              "func": "引起胰泌素分泌"
            },
            {
              "num": "2",
              "name": "十二指腸與空腸",
              "func": "胰泌素來源"
            },
            {
              "num": "3",
              "name": "胰泌素",
              "func": "促鹼性胰液"
            },
            {
              "num": "4",
              "name": "HCO3−與水",
              "func": "中和酸性食糜（1）"
            },
            {
              "num": "5",
              "name": "胃酸與胃蠕動",
              "func": "受胰泌素抑制"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreas-gi-hormones-node-L4-p2",
          "src": [
            "secretin#功能 / 機轉",
            "secretin#臨床應用",
            "secretin#國考重點"
          ]
        },
        {
          "id": "p3",
          "btnText": "胃的活動也受調節",
          "img": "figures/pancreas-gi-hormones-04.svg",
          "ratio": "待定",
          "caption": "胰泌素促進鹼性胰液分泌。圖中紅色點線代表胰泌素抑制胃酸分泌與胃蠕動。",
          "highlightNums": [
            "3",
            "5"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝食糜入腸；藍色實線＝泌胰泌素；綠色箭頭＝促鹼液；紅色點線 T 字頭＝抑胃；藍色虛線＝中和"
            },
            {
              "num": "1",
              "name": "酸性食糜",
              "func": "引起胰泌素分泌"
            },
            {
              "num": "2",
              "name": "十二指腸與空腸",
              "func": "胰泌素來源"
            },
            {
              "num": "3",
              "name": "胰泌素",
              "func": "促鹼性胰液"
            },
            {
              "num": "4",
              "name": "HCO3−與水",
              "func": "中和酸性食糜（1）"
            },
            {
              "num": "5",
              "name": "胃酸與胃蠕動",
              "func": "受胰泌素抑制"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreas-gi-hormones-node-L4-p3",
          "src": [
            "secretin#功能 / 機轉"
          ]
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "酸性食糜引起胰泌素後，主要促進哪種胰液？",
          "options": [
            {
              "id": "o0",
              "text": "富含HCO3−與水的鹼性液"
            },
            {
              "id": "o1",
              "text": "只含胰島素的液體"
            },
            {
              "id": "o2",
              "text": "富含胃酸的液體"
            },
            {
              "id": "o3",
              "text": "由膽囊製造的消化酶液"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "胰泌素主要促鹼性液，有助中和酸性食糜。",
          "hint": "注意酸刺激與鹼性液的連結。",
          "feedbackCorrect": "胰泌素主要促鹼性液，有助中和酸性食糜。",
          "src": [
            "secretin#功能 / 機轉",
            "secretin#臨床應用"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreas-gi-hormones-level-4-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "胰泌素對胃酸與胃蠕動的作用何者正確？",
          "options": [
            {
              "id": "o0",
              "text": "兩者都受抑制"
            },
            {
              "id": "o1",
              "text": "兩者都只受促進"
            },
            {
              "id": "o2",
              "text": "只促胃酸、不影響蠕動"
            },
            {
              "id": "o3",
              "text": "只促蠕動、不影響胃酸"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "胰泌素可抑制胃酸與胃蠕動。",
          "hint": "同一激素的不同作用需逐項辨認。",
          "feedbackCorrect": "胰泌素可抑制胃酸與胃蠕動。",
          "src": [
            "secretin#功能 / 機轉"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreas-gi-hormones-level-4-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L5",
      "title": "脂肪、蛋白質產物與CCK",
      "summary": "小腸黏膜分泌CCK，協調胰酶與膽汁到位。",
      "items": "小腸黏膜分泌CCK，協調胰酶與膽汁到位。",
      "states": [
        {
          "id": "p1",
          "btnText": "刺激與來源",
          "img": "figures/pancreas-gi-hormones-05.svg",
          "ratio": "待定",
          "caption": "長鏈脂肪酸及蛋白質消化產物刺激十二指腸與上段空腸黏膜分泌CCK。名稱雖含膽囊，不能因此把膽囊當成分泌來源。",
          "highlightNums": [
            "1",
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "長鏈脂肪酸",
              "func": "刺激CCK分泌"
            },
            {
              "num": "2",
              "name": "蛋白質消化產物",
              "func": "刺激CCK分泌"
            },
            {
              "num": "3",
              "name": "小腸黏膜",
              "func": "CCK來源"
            },
            {
              "num": "4",
              "name": "胰消化酶",
              "func": "分泌受促進"
            },
            {
              "num": "5",
              "name": "膽囊",
              "func": "收縮"
            },
            {
              "num": "6",
              "name": "歐迪氏括約肌",
              "func": "鬆弛"
            },
            {
              "num": "7",
              "name": "十二指腸",
              "func": "接收膽汁"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreas-gi-hormones-node-L5-p1",
          "src": [
            "cck#定義",
            "cck#功能 / 機轉",
            "cck#容易混淆"
          ]
        },
        {
          "id": "p2",
          "btnText": "胰酶與膽汁協調",
          "img": "figures/pancreas-gi-hormones-05.svg",
          "ratio": "待定",
          "caption": "CCK促進胰消化酶分泌，使膽囊收縮、歐迪氏括約肌鬆弛，讓膽汁排入十二指腸；三項作用共同配合食糜的消化。",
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
              "func": "刺激CCK分泌"
            },
            {
              "num": "2",
              "name": "蛋白質消化產物",
              "func": "刺激CCK分泌"
            },
            {
              "num": "3",
              "name": "小腸黏膜",
              "func": "CCK來源"
            },
            {
              "num": "4",
              "name": "胰消化酶",
              "func": "分泌受促進"
            },
            {
              "num": "5",
              "name": "膽囊",
              "func": "收縮"
            },
            {
              "num": "6",
              "name": "歐迪氏括約肌",
              "func": "鬆弛"
            },
            {
              "num": "7",
              "name": "十二指腸",
              "func": "接收膽汁"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreas-gi-hormones-node-L5-p2",
          "src": [
            "cck#功能 / 機轉",
            "cck#臨床應用"
          ]
        },
        {
          "id": "p3",
          "btnText": "和胰泌素比較",
          "img": "figures/pancreas-gi-hormones-05.svg",
          "ratio": "待定",
          "caption": "CCK主要促胰酶，胰泌素主要促鹼性胰液；CCK也抑制胃酸與胃蠕動。比較時分開刺激物、來源及作用，別只記名稱。",
          "highlightNums": [
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "長鏈脂肪酸",
              "func": "刺激CCK分泌"
            },
            {
              "num": "2",
              "name": "蛋白質消化產物",
              "func": "刺激CCK分泌"
            },
            {
              "num": "3",
              "name": "小腸黏膜",
              "func": "CCK來源"
            },
            {
              "num": "4",
              "name": "胰消化酶",
              "func": "分泌受促進"
            },
            {
              "num": "5",
              "name": "膽囊",
              "func": "收縮"
            },
            {
              "num": "6",
              "name": "歐迪氏括約肌",
              "func": "鬆弛"
            },
            {
              "num": "7",
              "name": "十二指腸",
              "func": "接收膽汁"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreas-gi-hormones-node-L5-p3",
          "src": [
            "cck#國考重點",
            "cck#臨床應用",
            "secretin#國考重點"
          ]
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "哪組刺激可促進CCK分泌？",
          "options": [
            {
              "id": "o0",
              "text": "長鏈脂肪酸與蛋白質消化產物"
            },
            {
              "id": "o1",
              "text": "只靠血中膽紅素增加"
            },
            {
              "id": "o2",
              "text": "只靠胰管中的HCO3−"
            },
            {
              "id": "o3",
              "text": "只靠胃酸被完全中和"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "長鏈脂肪酸與蛋白質消化產物可刺激CCK分泌。",
          "hint": "從進小腸的食糜成分找刺激。",
          "feedbackCorrect": "長鏈脂肪酸與蛋白質消化產物可刺激CCK分泌。",
          "src": [
            "cck#功能 / 機轉"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreas-gi-hormones-level-5-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "CCK協助膽汁排出的作用組合為何？",
          "options": [
            {
              "id": "o0",
              "text": "膽囊收縮、歐迪氏括約肌鬆弛"
            },
            {
              "id": "o1",
              "text": "膽囊鬆弛、歐迪氏括約肌收縮"
            },
            {
              "id": "o2",
              "text": "膽囊與歐迪氏括約肌都持續緊縮"
            },
            {
              "id": "o3",
              "text": "只使膽囊製造消化酶"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "CCK使膽囊收縮及歐迪氏括約肌鬆弛，膽汁可排入腸道。",
          "hint": "把儲存處與出口的動作分開。",
          "feedbackCorrect": "CCK使膽囊收縮及歐迪氏括約肌鬆弛，膽汁可排入腸道。",
          "src": [
            "cck#功能 / 機轉"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreas-gi-hormones-level-5-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L6",
      "title": "胃腸與胰島之間的訊號",
      "summary": "胃泌素、GIP與體制素各有促進與抑制項目，不能只用名稱推方向。",
      "items": "胃泌素、GIP與體制素各有促進與抑制項目，不能只用名稱推方向。",
      "states": [
        {
          "id": "p1",
          "btnText": "胃泌素與酸度回饋",
          "img": "figures/pancreas-gi-hormones-06.svg",
          "ratio": "待定",
          "caption": "靠近幽門的G細胞分泌胃泌素，促胃酸、胃蛋白酶原、胃運動與排空；胃竇pH低於3時，G細胞的胃泌素分泌受抑制。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝分泌胃泌素；藍色實線＝GIP 促進胰島素分泌；紅色點線 T 字頭＝體制素抑制"
            },
            {
              "num": "1",
              "name": "G細胞",
              "func": "靠近幽門，分泌胃泌素"
            },
            {
              "num": "2",
              "name": "胃泌素",
              "func": "促胃酸、胃蛋白酶原與胃運動"
            },
            {
              "num": "3",
              "name": "抑胃胜肽（胃抑素，GIP）",
              "func": "促胰島素，抑胃酸與胃運動"
            },
            {
              "num": "4",
              "name": "體制素",
              "func": "可來自下視丘與胰島δ細胞"
            },
            {
              "num": "5",
              "name": "胰島素與升糖素",
              "func": "都可受體制素抑制"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreas-gi-hormones-node-L6-p1",
          "src": [
            "gastrin#定義",
            "gastrin#功能 / 機轉"
          ]
        },
        {
          "id": "p2",
          "btnText": "抑胃胜肽促胰島素",
          "img": "figures/pancreas-gi-hormones-06.svg",
          "ratio": "待定",
          "caption": "抑胃胜肽（胃抑素，GIP）由小腸分泌，可抑制胃酸分泌和胃蠕動。胃泌素、GIP、CCK與胰泌素均可促進胰島素分泌。藍箭頭只代表促進胰島素分泌。",
          "highlightNums": [
            "2",
            "3"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝分泌胃泌素；藍色實線＝GIP 促進胰島素分泌；紅色點線 T 字頭＝體制素抑制"
            },
            {
              "num": "1",
              "name": "G細胞",
              "func": "靠近幽門，分泌胃泌素"
            },
            {
              "num": "2",
              "name": "胃泌素",
              "func": "促胃酸、胃蛋白酶原與胃運動"
            },
            {
              "num": "3",
              "name": "抑胃胜肽（胃抑素，GIP）",
              "func": "促胰島素，抑胃酸與胃運動"
            },
            {
              "num": "4",
              "name": "體制素",
              "func": "可來自下視丘與胰島δ細胞"
            },
            {
              "num": "5",
              "name": "胰島素與升糖素",
              "func": "都可受體制素抑制"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreas-gi-hormones-node-L6-p2",
          "src": [
            "incretin#功能 / 機轉",
            "incretin#容易混淆"
          ]
        },
        {
          "id": "p3",
          "btnText": "體制素的抑制訊號",
          "img": "figures/pancreas-gi-hormones-06.svg",
          "ratio": "待定",
          "caption": "胃壁內分泌細胞與胰島都分泌體制素。體制素（又稱體抑素 somatostatin）可由下視丘與胰島δ細胞分泌，抑GH、胰島素、升糖素及多種胃腸激素，也抑胃蠕動、胃酸與胰分泌，作用不只一項。",
          "highlightNums": [
            "4",
            "5"
          ],
          "legends": [
            {
              "name": "線條說明",
              "func": "黑實線＝分泌胃泌素；藍色實線＝GIP 促進胰島素分泌；紅色點線 T 字頭＝體制素抑制"
            },
            {
              "num": "1",
              "name": "G細胞",
              "func": "靠近幽門，分泌胃泌素"
            },
            {
              "num": "2",
              "name": "胃泌素",
              "func": "促胃酸、胃蛋白酶原與胃運動"
            },
            {
              "num": "3",
              "name": "抑胃胜肽（胃抑素，GIP）",
              "func": "促胰島素，抑胃酸與胃運動"
            },
            {
              "num": "4",
              "name": "體制素",
              "func": "可來自下視丘與胰島δ細胞"
            },
            {
              "num": "5",
              "name": "胰島素與升糖素",
              "func": "都可受體制素抑制"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pancreas-gi-hormones-node-L6-p3",
          "src": [
            "somatostatin#定義",
            "somatostatin#功能 / 機轉"
          ]
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "抑胃胜肽（胃抑素，GIP）的作用何者正確？",
          "options": [
            {
              "id": "o0",
              "text": "可促胰島素，並抑胃酸與胃運動"
            },
            {
              "id": "o1",
              "text": "抑制所有激素，包含胰島素"
            },
            {
              "id": "o2",
              "text": "就是胰島素的另一名稱"
            },
            {
              "id": "o3",
              "text": "只促胃酸，不影響胰島素"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "GIP可促胰島素，同時抑制胃酸與胃運動。",
          "hint": "依作用項目判斷方向。",
          "feedbackCorrect": "GIP可促胰島素，同時抑制胃酸與胃運動。",
          "src": [
            "incretin#容易混淆"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreas-gi-hormones-level-6-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "胰島內可分泌體制素的細胞是何者？",
          "options": [
            {
              "id": "o0",
              "text": "δ細胞"
            },
            {
              "id": "o1",
              "text": "β細胞"
            },
            {
              "id": "o2",
              "text": "腺泡細胞"
            },
            {
              "id": "o3",
              "text": "胰管上皮細胞"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "體制素可由胰島δ細胞分泌，不能與β細胞混淆。",
          "hint": "把激素配回分泌細胞。",
          "feedbackCorrect": "體制素可由胰島δ細胞分泌，不能與β細胞混淆。",
          "src": [
            "somatostatin#定義",
            "somatostatin#國考重點"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "pancreas-gi-hormones-level-6-2",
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
    "finish": "先定位胰頭與胰管，再分酶原活化、胰泌素與CCK；看清激素的來源和作用，就能接起腸道與胰臟的合作。"
  },
  "ending": {
    "prompt": "重點整理",
    "steps": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "胰尾定位最適合參考哪個器官？",
        "options": [
          {
            "id": "o0",
            "text": "脾"
          },
          {
            "id": "o1",
            "text": "十二指腸C形彎"
          },
          {
            "id": "o2",
            "text": "肝方形葉"
          },
          {
            "id": "o3",
            "text": "胃幽門G細胞"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胰尾朝向脾，胰頭則嵌在十二指腸C形彎。",
        "hint": "",
        "feedbackCorrect": "胰尾朝向脾，胰頭則嵌在十二指腸C形彎。",
        "src": [
          "pancreas-anatomy#國考重點"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-ending-1",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "胰泌素與CCK的主要分工何者正確？",
        "options": [
          {
            "id": "o0",
            "text": "胰泌素促鹼性液，CCK促胰酶"
          },
          {
            "id": "o1",
            "text": "胰泌素促胰酶，CCK只促胃酸"
          },
          {
            "id": "o2",
            "text": "兩者都只由膽囊分泌"
          },
          {
            "id": "o3",
            "text": "兩者都只促胰島激素經胰管流出"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胰泌素主要促鹼性胰液，CCK主要促胰酶。",
        "hint": "",
        "feedbackCorrect": "胰泌素主要促鹼性胰液，CCK主要促胰酶。",
        "src": [
          "secretin#國考重點",
          "cck#國考重點"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-ending-2",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "體制素能同時抑制胰島素與升糖素，應如何解讀？",
        "options": [
          {
            "id": "o0",
            "text": "不能僅由抑制其中一項就推整體血糖方向"
          },
          {
            "id": "o1",
            "text": "因此只會降低血糖"
          },
          {
            "id": "o2",
            "text": "因此只會升高血糖"
          },
          {
            "id": "o3",
            "text": "因此體制素就是胰島素"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "體制素作用於多項訊號，不能只用一項抑制推整體血糖。",
        "hint": "",
        "feedbackCorrect": "體制素作用於多項訊號，不能只用一項抑制推整體血糖。",
        "src": [
          "somatostatin#容易混淆"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-ending-3",
        "quizNoFigure": true
      }
    ],
    "completeMessage": "先定位胰頭與胰管，再分酶原活化、胰泌素與CCK；看清激素的來源和作用，就能接起腸道與胰臟的合作。"
  },
  "truefalse": [
    {
      "id": "pancreas-gi-hormones-tf-1",
      "statement": "CCK由膽囊黏膜分泌，所以才稱膽囊收縮素。",
      "answer": false,
      "feedback": "CCK分泌來源是小腸黏膜。",
      "template": "choice",
      "mode": "single",
      "prompt": "CCK由膽囊黏膜分泌，所以才稱膽囊收縮素。",
      "feedbackWrong": "CCK分泌來源是小腸黏膜。",
      "feedbackCorrect": "CCK分泌來源是小腸黏膜。",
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
      "src": [
        "cck#容易混淆"
      ],
      "bankEligible": false
    },
    {
      "id": "pancreas-gi-hormones-tf-2",
      "statement": "鹽酸活化胃蛋白酶原的規則，可以直接套到胰蛋白酶原。",
      "answer": false,
      "feedback": "胰蛋白酶原由小腸腸激酶啟動活化。",
      "template": "choice",
      "mode": "single",
      "prompt": "鹽酸活化胃蛋白酶原的規則，可以直接套到胰蛋白酶原。",
      "feedbackWrong": "胰蛋白酶原由小腸腸激酶啟動活化。",
      "feedbackCorrect": "胰蛋白酶原由小腸腸激酶啟動活化。",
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
      "src": [
        "zymogen-activation#容易混淆"
      ],
      "bankEligible": false
    },
    {
      "id": "pancreas-gi-hormones-tf-3",
      "statement": "腺泡消化酶與胰管鹼性液的分工不同。",
      "answer": true,
      "feedback": "腺泡分泌消化酶，胰管上皮另分泌HCO3−與水。",
      "template": "choice",
      "mode": "single",
      "prompt": "腺泡消化酶與胰管鹼性液的分工不同。",
      "feedbackWrong": "腺泡分泌消化酶，胰管上皮另分泌HCO3−與水。",
      "feedbackCorrect": "腺泡分泌消化酶，胰管上皮另分泌HCO3−與水。",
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
      "src": [
        "pancreatic-enzymes#國考重點",
        "pancreatic-enzymes#容易混淆"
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
        "prompt": "胰臟分為哪三部？",
        "options": [
          {
            "id": "o0",
            "text": "頭、體、尾"
          },
          {
            "id": "o1",
            "text": "皮質、髓質、腎盂"
          },
          {
            "id": "o2",
            "text": "左葉、方形葉、尾葉"
          },
          {
            "id": "o3",
            "text": "黏膜、黏膜下層、漿膜"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胰臟分頭、體、尾。",
        "hint": "",
        "feedbackCorrect": "胰臟分頭、體、尾。",
        "src": [
          "pancreas-anatomy#定義"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-foundation-q01",
        "quizNoFigure": true,
        "revisitLevel": "L1",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "胰脂肪酶的作用物為何？",
        "options": [
          {
            "id": "o0",
            "text": "三酸甘油酯"
          },
          {
            "id": "o1",
            "text": "DNA與RNA"
          },
          {
            "id": "o2",
            "text": "澱粉"
          },
          {
            "id": "o3",
            "text": "HCO3−"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胰脂肪酶作用於三酸甘油酯。",
        "hint": "",
        "feedbackCorrect": "胰脂肪酶作用於三酸甘油酯。",
        "src": [
          "pancreatic-enzymes#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-foundation-q02",
        "quizNoFigure": true,
        "revisitLevel": "L2",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "酶原一詞表示何者？",
        "options": [
          {
            "id": "o0",
            "text": "尚未活化的消化酶前驅物"
          },
          {
            "id": "o1",
            "text": "已吸收的單醣"
          },
          {
            "id": "o2",
            "text": "膽汁內的膽鹽"
          },
          {
            "id": "o3",
            "text": "胰管的鹼性水分"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "酶原是未活化前驅物。",
        "hint": "",
        "feedbackCorrect": "酶原是未活化前驅物。",
        "src": [
          "zymogen-activation#定義"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-foundation-q03",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "胰泌素的分泌來源與作用配對何者正確？",
        "options": [
          {
            "id": "o0",
            "text": "小腸來源，促進鹼性胰液"
          },
          {
            "id": "o1",
            "text": "胰島來源，只促胃酸"
          },
          {
            "id": "o2",
            "text": "膽囊來源，製造全部消化酶"
          },
          {
            "id": "o3",
            "text": "胃壁細胞來源，直接成為胃酸"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胰泌素由小腸分泌，促進富含HCO3−與水的胰液。",
        "hint": "",
        "feedbackCorrect": "胰泌素由小腸分泌，促進富含HCO3−與水的胰液。",
        "src": [
          "secretin#功能 / 機轉",
          "secretin#容易混淆"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-foundation-q04",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "CCK主要促進哪種胰臟分泌？",
        "options": [
          {
            "id": "o0",
            "text": "胰消化酶"
          },
          {
            "id": "o1",
            "text": "只分泌胃酸"
          },
          {
            "id": "o2",
            "text": "只分泌內在因子"
          },
          {
            "id": "o3",
            "text": "只分泌膽紅素"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "CCK主要促進胰酶分泌。",
        "hint": "",
        "feedbackCorrect": "CCK主要促進胰酶分泌。",
        "src": [
          "cck#國考重點"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-foundation-q05",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "胃泌素由哪種細胞分泌？",
        "options": [
          {
            "id": "o0",
            "text": "靠近幽門的G細胞"
          },
          {
            "id": "o1",
            "text": "胰島δ細胞"
          },
          {
            "id": "o2",
            "text": "胰腺泡細胞"
          },
          {
            "id": "o3",
            "text": "胰管上皮細胞"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胃泌素由靠近幽門的G細胞分泌。",
        "hint": "",
        "feedbackCorrect": "胃泌素由靠近幽門的G細胞分泌。",
        "src": [
          "gastrin#定義"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-foundation-q06",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 45
      }
    ],
    "case": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "依胰臟定位圖，哪個編號表示朝向脾的胰尾？",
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
        "feedbackWrong": "圖中3為胰尾，朝向脾。",
        "hint": "",
        "feedbackCorrect": "圖中3為胰尾，朝向脾。",
        "src": [
          "pancreas-anatomy#功能 / 機轉"
        ],
        "bankEligible": false,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-case-q01",
        "quizFigure": {
          "img": "figures/pancreas-gi-hormones-01.webp",
          "ratio": "待定",
          "legendMode": "none"
        },
        "revisitLevel": "L1",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "整理活化鏈時，腸激酶之後形成的胰蛋白酶還能做什麼？",
        "options": [
          {
            "id": "o0",
            "text": "活化胰凝乳蛋白酶原等"
          },
          {
            "id": "o1",
            "text": "直接成為膽鹽"
          },
          {
            "id": "o2",
            "text": "取代所有刷狀緣酶"
          },
          {
            "id": "o3",
            "text": "把胃酸變成胰島激素"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胰蛋白酶接續活化其他酶原。",
        "hint": "",
        "feedbackCorrect": "胰蛋白酶接續活化其他酶原。",
        "src": [
          "zymogen-activation#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-case-q02",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "酸性食糜到十二指腸，需要中和酸的胰液，應連到何者？",
        "options": [
          {
            "id": "o0",
            "text": "胰泌素促進HCO3−與水分泌"
          },
          {
            "id": "o1",
            "text": "胃泌素只促膽鹽回收"
          },
          {
            "id": "o2",
            "text": "CCK由膽囊製造胃酸"
          },
          {
            "id": "o3",
            "text": "GIP經主胰管輸送胰島素"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胰泌素促鹼性液，可中和酸性食糜。",
        "hint": "",
        "feedbackCorrect": "胰泌素促鹼性液，可中和酸性食糜。",
        "src": [
          "secretin#功能 / 機轉",
          "secretin#臨床應用"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-case-q03",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "長鏈脂肪酸進入小腸後，要協調胰酶與膽汁，最直接對應何者？",
        "options": [
          {
            "id": "o0",
            "text": "小腸分泌CCK"
          },
          {
            "id": "o1",
            "text": "胃酸直接活化所有胰酶原"
          },
          {
            "id": "o2",
            "text": "胰島激素經胰管進腸道"
          },
          {
            "id": "o3",
            "text": "體制素全面促進胰分泌"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "CCK促胰酶、膽囊收縮與歐迪氏括約肌鬆弛。",
        "hint": "",
        "feedbackCorrect": "CCK促胰酶、膽囊收縮與歐迪氏括約肌鬆弛。",
        "src": [
          "cck#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-case-q04",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "胃竇pH低於3時，G細胞的胃泌素分泌如何變化？",
        "options": [
          {
            "id": "o0",
            "text": "受到抑制"
          },
          {
            "id": "o1",
            "text": "持續增加且無回饋"
          },
          {
            "id": "o2",
            "text": "轉成胰蛋白酶原"
          },
          {
            "id": "o3",
            "text": "改由胰管上皮分泌"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胃竇pH低於3，G細胞胃泌素分泌受抑制。",
        "hint": "",
        "feedbackCorrect": "胃竇pH低於3，G細胞胃泌素分泌受抑制。",
        "src": [
          "gastrin#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "pancreas-gi-hormones-case-q05",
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
      "pancreas-gi-hormones-node-L1-common-bile-duct",
      "pancreas-gi-hormones-node-L1-pancreatic-duct",
      "pancreas-gi-hormones-node-L1-pancreas-head",
      "pancreas-gi-hormones-node-L1-pancreas-tail",
      "pancreas-gi-hormones-node-L2-acinar",
      "pancreas-gi-hormones-node-L2-islets",
      "pancreas-gi-hormones-node-L2-pancreatic-duct-detail",
      "pancreas-gi-hormones-node-L3-p1",
      "pancreas-gi-hormones-node-L3-p2",
      "pancreas-gi-hormones-node-L3-p3",
      "pancreas-gi-hormones-node-L4-p1",
      "pancreas-gi-hormones-node-L4-p2",
      "pancreas-gi-hormones-node-L4-p3",
      "pancreas-gi-hormones-node-L5-p1",
      "pancreas-gi-hormones-node-L5-p2",
      "pancreas-gi-hormones-node-L5-p3",
      "pancreas-gi-hormones-node-L6-p1",
      "pancreas-gi-hormones-node-L6-p2",
      "pancreas-gi-hormones-node-L6-p3"
    ],
    "questionIds": {
      "levels": {
        "L1": [
          "pancreas-gi-hormones-level-1-d7-l1-q1",
          "pancreas-gi-hormones-level-1-d7-l1-q2",
          "pancreas-gi-hormones-level-1-d7-l1-q3",
          "pancreas-gi-hormones-level-1-d7-l1-q4"
        ],
        "L2": [
          "pancreas-gi-hormones-level-2-d7-l2-q1",
          "pancreas-gi-hormones-level-2-d7-l2-q2",
          "pancreas-gi-hormones-level-2-d7-l2-q3",
          "pancreas-gi-hormones-level-2-d7-l2-q4"
        ],
        "L3": [
          "pancreas-gi-hormones-level-3-1",
          "pancreas-gi-hormones-level-3-2"
        ],
        "L4": [
          "pancreas-gi-hormones-level-4-1",
          "pancreas-gi-hormones-level-4-2"
        ],
        "L5": [
          "pancreas-gi-hormones-level-5-1",
          "pancreas-gi-hormones-level-5-2"
        ],
        "L6": [
          "pancreas-gi-hormones-level-6-1",
          "pancreas-gi-hormones-level-6-2"
        ]
      },
      "ending": [
        "pancreas-gi-hormones-ending-1",
        "pancreas-gi-hormones-ending-2",
        "pancreas-gi-hormones-ending-3"
      ],
      "truefalse": [
        "pancreas-gi-hormones-tf-1",
        "pancreas-gi-hormones-tf-2",
        "pancreas-gi-hormones-tf-3"
      ],
      "foundation": [
        "pancreas-gi-hormones-foundation-q01",
        "pancreas-gi-hormones-foundation-q02",
        "pancreas-gi-hormones-foundation-q03",
        "pancreas-gi-hormones-foundation-q04",
        "pancreas-gi-hormones-foundation-q05",
        "pancreas-gi-hormones-foundation-q06"
      ],
      "case": [
        "pancreas-gi-hormones-case-q01",
        "pancreas-gi-hormones-case-q02",
        "pancreas-gi-hormones-case-q03",
        "pancreas-gi-hormones-case-q04",
        "pancreas-gi-hormones-case-q05"
      ]
    },
    "nodeTotal": 19,
    "questionTotal": 33
  }
};
window.LaunchStages = {
  "L1": [
    {
      "url": "stages/l1.html",
      "nodeNamespace": ""
    }
  ],
  "L2": [
    {
      "url": "stages/l2.html",
      "nodeNamespace": ""
    }
  ]
};
