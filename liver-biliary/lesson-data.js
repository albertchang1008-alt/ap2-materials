window.MaterialShellContent = {
  "title": "肝臟與膽汁路徑",
  "slug": "liver-biliary",
  "activityId": "dig-liver-biliary-v1",
  "materialVersion": "liver-biliary-ag1",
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
    "prompt": "血液進入肝臟，膽汁離開肝細胞，走的是不同路。先辨肝臟右葉、左葉和膽囊，再追蹤血流、膽道與膽鹽回收。"
  },
  "levels": [
    {
      "id": "L1",
      "title": "肝臟左右葉與膽囊",
      "summary": "從圖上辨認肝臟右葉、左葉和膽囊。",
      "kind": "figure",
      "figure": {
        "lesson": "stages/l1.html",
        "stage": "L1"
      }
    },
    {
      "id": "L1-back",
      "title": "肝臟後下面",
      "summary": "在肝臟後下面找出方形葉和尾葉，並用膽囊和下腔靜脈定位。",
      "kind": "figure",
      "figure": {
        "lesson": "stages/l1-back.html",
        "stage": "L1-back"
      }
    },
    {
      "id": "L2",
      "title": "肝門與雙重供血",
      "summary": "肝門是管道出入口；肝動脈與肝門靜脈把血液送進肝臟。",
      "kind": "figure",
      "figure": {
        "lesson": "stages/l2.html",
        "stage": "L2"
      }
    },
    {
      "id": "L3",
      "title": "肝小葉與竇狀隙",
      "summary": "肝小葉略呈六角形，血液由周邊流向中央靜脈。",
      "kind": "figure",
      "figure": {
        "lesson": "stages/l3.html",
        "stage": "L3"
      }
    },
    {
      "id": "L4",
      "title": "膽汁的主線與支線",
      "summary": "微膽管接膽管與肝管，總肝管與膽囊管接成總膽管。",
      "kind": "figure",
      "figure": {
        "lesson": "stages/l4-upstream.html",
        "stage": "L4"
      }
    },
    {
      "id": "L5",
      "title": "膽囊儲存與膽汁功能",
      "summary": "肝細胞造膽汁，膽囊儲存濃縮；膽鹽乳化脂肪，並非消化酶水解。",
      "kind": "figure",
      "figure": {
        "lesson": "stages/l5.html",
        "stage": "L5"
      }
    },
    {
      "id": "L6",
      "title": "膽鹽回肝再利用",
      "summary": "膽鹽由迴腸重吸收後，經門脈回肝再利用。",
      "items": "膽鹽由迴腸重吸收後，經門脈回肝再利用。",
      "states": [
        {
          "id": "p1",
          "btnText": "迴腸回收",
          "img": "figures/liver-biliary-06.svg",
          "ratio": "待定",
          "caption": "腸肝循環是膽鹽由腸道再吸收後回到肝臟重複利用。本關列97%由迴腸重吸收，少量則隨糞便流失。",
          "highlightNums": [
            "1",
            "2",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "腸道膽鹽",
              "func": "參與脂質處理"
            },
            {
              "num": "2",
              "name": "迴腸",
              "func": "重吸收部位"
            },
            {
              "num": "3",
              "name": "門脈",
              "func": "回肝路線"
            },
            {
              "num": "4",
              "name": "肝臟",
              "func": "再利用與補製"
            },
            {
              "num": "5",
              "name": "糞便",
              "func": "少量膽鹽流失"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "liver-biliary-node-L6-p1",
          "src": [
            "enterohepatic-circulation#定義",
            "enterohepatic-circulation#功能 / 機轉"
          ]
        },
        {
          "id": "p2",
          "btnText": "由門脈回肝",
          "img": "figures/liver-biliary-06.svg",
          "ratio": "待定",
          "caption": "迴腸重吸收的膽鹽經門脈回到肝臟，這條回肝路線不是乳糜微粒的淋巴運送途徑。比較時要先辨運送的物質。",
          "highlightNums": [
            "2",
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "腸道膽鹽",
              "func": "參與脂質處理"
            },
            {
              "num": "2",
              "name": "迴腸",
              "func": "重吸收部位"
            },
            {
              "num": "3",
              "name": "門脈",
              "func": "回肝路線"
            },
            {
              "num": "4",
              "name": "肝臟",
              "func": "再利用與補製"
            },
            {
              "num": "5",
              "name": "糞便",
              "func": "少量膽鹽流失"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "liver-biliary-node-L6-p2",
          "src": [
            "enterohepatic-circulation#功能 / 機轉",
            "enterohepatic-circulation#容易混淆"
          ]
        },
        {
          "id": "p3",
          "btnText": "纖維與流失",
          "img": "figures/liver-biliary-06.svg",
          "ratio": "待定",
          "caption": "水溶性膳食纖維如燕麥可結合膽鹽、增加排出，促使肝使用膽固醇補製膽鹽。這個例子把膽鹽流失與回收再利用接起來。",
          "highlightNums": [
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "腸道膽鹽",
              "func": "參與脂質處理"
            },
            {
              "num": "2",
              "name": "迴腸",
              "func": "重吸收部位"
            },
            {
              "num": "3",
              "name": "門脈",
              "func": "回肝路線"
            },
            {
              "num": "4",
              "name": "肝臟",
              "func": "再利用與補製"
            },
            {
              "num": "5",
              "name": "糞便",
              "func": "少量膽鹽流失"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "liver-biliary-node-L6-p3",
          "src": [
            "enterohepatic-circulation#臨床應用"
          ]
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "回收膽鹽的主要腸段是何者？",
          "options": [
            {
              "id": "o0",
              "text": "迴腸"
            },
            {
              "id": "o1",
              "text": "胃體"
            },
            {
              "id": "o2",
              "text": "升結腸"
            },
            {
              "id": "o3",
              "text": "食道"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "迴腸是膽鹽重吸收的部位。",
          "hint": "把回收部位與回肝路線分開。",
          "feedbackCorrect": "迴腸是膽鹽重吸收的部位。",
          "src": [
            "enterohepatic-circulation#國考重點"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "liver-biliary-level-6-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "迴腸回收的膽鹽經哪條路回到肝臟？",
          "options": [
            {
              "id": "o0",
              "text": "門脈"
            },
            {
              "id": "o1",
              "text": "乳糜微粒的淋巴路徑"
            },
            {
              "id": "o2",
              "text": "膽囊管直接流入血液"
            },
            {
              "id": "o3",
              "text": "肛管"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "膽鹽回肝經門脈，不是乳糜微粒的淋巴運送。",
          "hint": "看是膽鹽回收還是脂質包裝。",
          "feedbackCorrect": "膽鹽回肝經門脈，不是乳糜微粒的淋巴運送。",
          "src": [
            "enterohepatic-circulation#容易混淆"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "liver-biliary-level-6-2",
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
    "finish": "左右葉、肝門、小葉與膽道各有角色；分開血流與膽汁路線，就能把肝膽構造接起來。"
  },
  "ending": {
    "prompt": "重點整理",
    "steps": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "鐮狀韌帶與肝表面的關係何者正確？",
        "options": [
          {
            "id": "o0",
            "text": "區分左右葉"
          },
          {
            "id": "o1",
            "text": "等同中央靜脈"
          },
          {
            "id": "o2",
            "text": "形成總膽管"
          },
          {
            "id": "o3",
            "text": "是臍動脈遺跡"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "鐮狀韌帶區分肝左右葉。",
        "hint": "",
        "feedbackCorrect": "鐮狀韌帶區分肝左右葉。",
        "src": [
          "liver-lobes#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-ending-1",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "總膽管與胰管的共同會合處是何者？",
        "options": [
          {
            "id": "o0",
            "text": "肝胰壺腹"
          },
          {
            "id": "o1",
            "text": "肝門靜脈"
          },
          {
            "id": "o2",
            "text": "中央靜脈"
          },
          {
            "id": "o3",
            "text": "迴盲瓣"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "總膽管與胰管會合成肝胰壺腹，通十二指腸。",
        "hint": "",
        "feedbackCorrect": "總膽管與胰管會合成肝胰壺腹，通十二指腸。",
        "src": [
          "biliary-tree#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-ending-2",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "腸肝循環主要回收哪種成分？",
        "options": [
          {
            "id": "o0",
            "text": "膽鹽"
          },
          {
            "id": "o1",
            "text": "肝板"
          },
          {
            "id": "o2",
            "text": "肝圓韌帶"
          },
          {
            "id": "o3",
            "text": "外括約肌"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "膽鹽從腸道回收後經門脈回肝再利用。",
        "hint": "",
        "feedbackCorrect": "膽鹽從腸道回收後經門脈回肝再利用。",
        "src": [
          "enterohepatic-circulation#定義"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-ending-3",
        "quizNoFigure": true
      }
    ],
    "completeMessage": "左右葉、肝門、小葉與膽道各有角色；分開血流與膽汁路線，就能把肝膽構造接起來。"
  },
  "truefalse": [
    {
      "id": "liver-biliary-tf-1",
      "statement": "肝靜脈與肝門靜脈都表示血液流入肝臟。",
      "answer": false,
      "feedback": "肝門靜脈流入，肝靜脈流出。",
      "template": "choice",
      "mode": "single",
      "prompt": "肝靜脈與肝門靜脈都表示血液流入肝臟。",
      "feedbackWrong": "肝門靜脈流入，肝靜脈流出。",
      "feedbackCorrect": "肝門靜脈流入，肝靜脈流出。",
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
        "hepatic-circulation#容易混淆"
      ],
      "bankEligible": false
    },
    {
      "id": "liver-biliary-tf-2",
      "statement": "膽汁一定要先進膽囊，才可能到十二指腸。",
      "answer": false,
      "feedback": "膽囊管是儲存支線，膽汁不必先通過膽囊。",
      "template": "choice",
      "mode": "single",
      "prompt": "膽汁一定要先進膽囊，才可能到十二指腸。",
      "feedbackWrong": "膽囊管是儲存支線，膽汁不必先通過膽囊。",
      "feedbackCorrect": "膽囊管是儲存支線，膽汁不必先通過膽囊。",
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
        "biliary-tree#容易混淆"
      ],
      "bankEligible": false
    },
    {
      "id": "liver-biliary-tf-3",
      "statement": "中央靜脈不屬於肝三合體。",
      "answer": true,
      "feedback": "肝三合體在周邊，中央靜脈不在其中。",
      "template": "choice",
      "mode": "single",
      "prompt": "中央靜脈不屬於肝三合體。",
      "feedbackWrong": "肝三合體在周邊，中央靜脈不在其中。",
      "feedbackCorrect": "肝三合體在周邊，中央靜脈不在其中。",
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
        "liver-lobule#容易混淆"
      ],
      "bankEligible": false
    }
  ],
  "assessment": {
    "intro": "七關完成了。接下來先做先備確認，再把概念用在短情境中；答錯可以回到對應關卡複習。",
    "foundation": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "哪兩個名稱都是肝葉？",
        "options": [
          {
            "id": "o0",
            "text": "右葉和左葉"
          },
          {
            "id": "o1",
            "text": "左葉和膽囊"
          },
          {
            "id": "o2",
            "text": "右葉和膽囊"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "右葉和左葉都是肝葉。膽囊可儲存、濃縮膽汁。",
        "hint": "",
        "feedbackCorrect": "右葉和左葉都是肝葉。膽囊可儲存、濃縮膽汁。",
        "src": [
          "liver-lobes#功能 / 機轉",
          "gallbladder#容易混淆"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-foundation-q01",
        "quizNoFigure": true,
        "revisitLevel": "L1",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "肝臟雙重供血的兩條流入血管為何？",
        "options": [
          {
            "id": "o0",
            "text": "肝動脈與肝門靜脈"
          },
          {
            "id": "o1",
            "text": "肝靜脈與下腔靜脈"
          },
          {
            "id": "o2",
            "text": "膽囊管與總膽管"
          },
          {
            "id": "o3",
            "text": "中央靜脈與胰管"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "肝動脈與肝門靜脈雙重供血。",
        "hint": "",
        "feedbackCorrect": "肝動脈與肝門靜脈雙重供血。",
        "src": [
          "hepatic-circulation#定義"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-foundation-q02",
        "quizNoFigure": true,
        "revisitLevel": "L2",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "肝小葉的血液通常由哪裡流向哪裡？",
        "options": [
          {
            "id": "o0",
            "text": "周邊流向中央靜脈"
          },
          {
            "id": "o1",
            "text": "中央靜脈流向膽囊"
          },
          {
            "id": "o2",
            "text": "總膽管流向肝門靜脈"
          },
          {
            "id": "o3",
            "text": "肝管流向竇狀隙"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "肝小葉血液由周邊流向中央靜脈。",
        "hint": "",
        "feedbackCorrect": "肝小葉血液由周邊流向中央靜脈。",
        "src": [
          "liver-lobule#國考重點"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-foundation-q03",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "膽道由近肝細胞端開始，何者排在較前面？",
        "options": [
          {
            "id": "o0",
            "text": "微膽管"
          },
          {
            "id": "o1",
            "text": "總膽管"
          },
          {
            "id": "o2",
            "text": "胰管"
          },
          {
            "id": "o3",
            "text": "十二指腸"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "微膽管接膽管、左右肝管與總肝管。",
        "hint": "",
        "feedbackCorrect": "微膽管接膽管、左右肝管與總肝管。",
        "src": [
          "biliary-tree#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-foundation-q04",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "膽汁成分中最多的是何者？",
        "options": [
          {
            "id": "o0",
            "text": "水"
          },
          {
            "id": "o1",
            "text": "只有膽固醇"
          },
          {
            "id": "o2",
            "text": "只有膽鹽"
          },
          {
            "id": "o3",
            "text": "消化酶"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "膽汁以水最多，另有膽鹽等成分。",
        "hint": "",
        "feedbackCorrect": "膽汁以水最多，另有膽鹽等成分。",
        "src": [
          "bile#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-foundation-q05",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "少量未回收的膽鹽主要可隨何者流失？",
        "options": [
          {
            "id": "o0",
            "text": "糞便"
          },
          {
            "id": "o1",
            "text": "肝板"
          },
          {
            "id": "o2",
            "text": "垂體門脈"
          },
          {
            "id": "o3",
            "text": "外括約肌"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "少量膽鹽隨糞便流失。",
        "hint": "",
        "feedbackCorrect": "少量膽鹽隨糞便流失。",
        "src": [
          "enterohepatic-circulation#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-foundation-q06",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 45
      }
    ],
    "case": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "觀察肝臟內臟面時，要找出儲存、濃縮膽汁的構造。你會找哪一個？",
        "options": [
          {
            "id": "o0",
            "text": "膽囊"
          },
          {
            "id": "o1",
            "text": "右葉"
          },
          {
            "id": "o2",
            "text": "左葉"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "膽囊位於肝臟內臟面，會儲存、濃縮膽汁。",
        "hint": "",
        "feedbackCorrect": "膽囊位於肝臟內臟面，會儲存、濃縮膽汁。",
        "src": [
          "gallbladder#定義",
          "gallbladder#容易混淆"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-case-q01",
        "quizNoFigure": true,
        "revisitLevel": "L1",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "追蹤消化道吸收的營養進肝，應先辨認哪條流入血管？",
        "options": [
          {
            "id": "o0",
            "text": "肝門靜脈"
          },
          {
            "id": "o1",
            "text": "肝靜脈"
          },
          {
            "id": "o2",
            "text": "總膽管"
          },
          {
            "id": "o3",
            "text": "膽囊管"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "肝門靜脈帶消化道吸收的營養進肝。",
        "hint": "",
        "feedbackCorrect": "肝門靜脈帶消化道吸收的營養進肝。",
        "src": [
          "hepatic-circulation#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-case-q02",
        "quizNoFigure": true,
        "revisitLevel": "L2",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "在肝板之間尋找血液接近肝細胞的空間，應找何者？",
        "options": [
          {
            "id": "o0",
            "text": "竇狀隙"
          },
          {
            "id": "o1",
            "text": "膽囊腔"
          },
          {
            "id": "o2",
            "text": "肛管"
          },
          {
            "id": "o3",
            "text": "垂體莖"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "肝板間是竇狀隙，血中物質可由壁孔到肝細胞。",
        "hint": "",
        "feedbackCorrect": "肝板間是竇狀隙，血中物質可由壁孔到肝細胞。",
        "src": [
          "liver-lobule#功能 / 機轉",
          "liver-lobule#臨床應用"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-case-q03",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "膽道圖中，哪個編號是通向膽囊儲存支線的膽囊管？",
        "options": [
          {
            "id": "o0",
            "text": "5"
          },
          {
            "id": "o1",
            "text": "4"
          },
          {
            "id": "o2",
            "text": "6"
          },
          {
            "id": "o3",
            "text": "7"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "圖中5為膽囊管，可使膽汁進出膽囊。",
        "hint": "",
        "feedbackCorrect": "圖中5為膽囊管，可使膽汁進出膽囊。",
        "src": [
          "biliary-tree#臨床應用",
          "biliary-tree#容易混淆"
        ],
        "bankEligible": false,
        "quizImgState": null,
        "id": "liver-biliary-case-q04",
        "quizFigure": {
          "img": "figures/liver-biliary-04.svg",
          "ratio": "待定",
          "legendMode": "none"
        },
        "revisitLevel": "L4",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "水溶性膳食纖維增加膽鹽排出後，肝可使用何者補製膽鹽？",
        "options": [
          {
            "id": "o0",
            "text": "膽固醇"
          },
          {
            "id": "o1",
            "text": "外括約肌"
          },
          {
            "id": "o2",
            "text": "中央靜脈本身"
          },
          {
            "id": "o3",
            "text": "肝圓韌帶"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "水溶性纖維可結合膽鹽增加排出，促肝用膽固醇補製膽鹽。",
        "hint": "",
        "feedbackCorrect": "水溶性纖維可結合膽鹽增加排出，促肝用膽固醇補製膽鹽。",
        "src": [
          "enterohepatic-circulation#臨床應用"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "liver-biliary-case-q05",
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
      "liver-biliary-node-L1-right-lobe",
      "liver-biliary-node-L1-left-lobe",
      "liver-biliary-node-L1-gallbladder",
      "liver-biliary-node-L1-back-right-lobe",
      "liver-biliary-node-L1-back-left-lobe",
      "liver-biliary-node-L1-back-quadrate-lobe",
      "liver-biliary-node-L1-back-caudate-lobe",
      "liver-biliary-node-L1-back-gallbladder",
      "liver-biliary-node-L1-back-inferior-vena-cava",
      "liver-biliary-node-L2-portal-venule",
      "liver-biliary-node-L2-portal-arteriole",
      "liver-biliary-node-L2-portal-entry",
      "liver-biliary-node-L2-outflow",
      "liver-biliary-node-L2-sinusoids",
      "liver-biliary-node-L2-central-vein",
      "liver-biliary-node-L3-lobules",
      "liver-biliary-node-L3-central-vein",
      "liver-biliary-node-L3-sinusoids",
      "liver-biliary-node-L3-plates",
      "liver-biliary-node-L3-portal-venule",
      "liver-biliary-node-L3-portal-arteriole",
      "liver-biliary-node-L3-bile-duct",
      "liver-biliary-node-L4-left-hepatic-duct",
      "liver-biliary-node-L4-right-hepatic-duct",
      "liver-biliary-node-L4-common-hepatic-duct",
      "liver-biliary-node-L4-cystic-duct",
      "liver-biliary-node-L4-common-bile-duct",
      "liver-biliary-node-L4-gallbladder",
      "liver-biliary-node-L4-downstream-common-bile-duct",
      "liver-biliary-node-L4-downstream-pancreatic-duct",
      "liver-biliary-node-L5-gallbladder",
      "liver-biliary-node-L5-cystic-duct",
      "liver-biliary-node-L5-common-bile-duct",
      "liver-biliary-node-L5-liver",
      "liver-biliary-node-L6-p1",
      "liver-biliary-node-L6-p2",
      "liver-biliary-node-L6-p3"
    ],
    "questionIds": {
      "levels": {
        "L1": [
          "liver-biliary-level-1-d6-l1-q1",
          "liver-biliary-level-1-d6-l1-q2",
          "liver-biliary-level-1-d6-l1-q3",
          "liver-biliary-level-1-d6-l1-q4"
        ],
        "L2": [
          "liver-biliary-level-2-d6-l2-q1",
          "liver-biliary-level-2-d6-l2-q2",
          "liver-biliary-level-2-d6-l2-q3",
          "liver-biliary-level-2-d6-l2-q4"
        ],
        "L3": [
          "liver-biliary-level-3-d6-l3-q1",
          "liver-biliary-level-3-d6-l3-q2",
          "liver-biliary-level-3-d6-l3-q3",
          "liver-biliary-level-3-d6-l3-q4"
        ],
        "L4": [
          "liver-biliary-level-4-d6-l4-q1",
          "liver-biliary-level-4-d6-l4-q2",
          "liver-biliary-level-4-d6-l4-q3",
          "liver-biliary-level-4-d6-l4-q4",
          "liver-biliary-level-4-d6-l4d-q1",
          "liver-biliary-level-4-d6-l4d-q2",
          "liver-biliary-level-4-d6-l4d-q3"
        ],
        "L5": [
          "liver-biliary-level-5-d6-l5-q1",
          "liver-biliary-level-5-d6-l5-q2",
          "liver-biliary-level-5-d6-l5-q3"
        ],
        "L6": [
          "liver-biliary-level-6-1",
          "liver-biliary-level-6-2"
        ],
        "L1-back": [
          "liver-biliary-level-L1-back-d6-l1-back-q1",
          "liver-biliary-level-L1-back-d6-l1-back-q2",
          "liver-biliary-level-L1-back-d6-l1-back-q3"
        ]
      },
      "ending": [
        "liver-biliary-ending-1",
        "liver-biliary-ending-2",
        "liver-biliary-ending-3"
      ],
      "truefalse": [
        "liver-biliary-tf-1",
        "liver-biliary-tf-2",
        "liver-biliary-tf-3"
      ],
      "foundation": [
        "liver-biliary-foundation-q01",
        "liver-biliary-foundation-q02",
        "liver-biliary-foundation-q03",
        "liver-biliary-foundation-q04",
        "liver-biliary-foundation-q05",
        "liver-biliary-foundation-q06"
      ],
      "case": [
        "liver-biliary-case-q01",
        "liver-biliary-case-q02",
        "liver-biliary-case-q03",
        "liver-biliary-case-q04",
        "liver-biliary-case-q05"
      ]
    },
    "nodeTotal": 37,
    "questionTotal": 44
  }
};
window.LaunchStages = {
  "L1": [
    {
      "url": "stages/l1.html",
      "nodeNamespace": ""
    }
  ],
  "L1-back": [
    {
      "url": "stages/l1-back.html",
      "nodeNamespace": ""
    }
  ],
  "L2": [
    {
      "url": "stages/l2.html",
      "nodeNamespace": ""
    }
  ],
  "L3": [
    {
      "url": "stages/l3.html",
      "nodeNamespace": ""
    }
  ],
  "L4": [
    {
      "url": "stages/l4-upstream.html",
      "nodeNamespace": ""
    },
    {
      "url": "stages/l4-downstream.html",
      "nodeNamespace": "downstream-"
    }
  ],
  "L5": [
    {
      "url": "stages/l5.html",
      "nodeNamespace": ""
    }
  ]
};
