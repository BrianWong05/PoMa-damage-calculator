/* 葉子＆大針蜂 — 來源：brybry 遊戲資料表（trainerId 10017000003，初登場 v2.72.0） */
(function (root) {
  const PAIR = {
    "id": "10017000003",
    "releaseDate": "2026-09-01",
    "name": "葉子＆大針蜂",
    "short": "葉子",
    "mon": "大針蜂",
    "type": "bug",
    "weak": "fire",
    "role": "field",
    "exRole": "sprint",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "蟲",
      "關都",
      "主角",
      "真新鎮"
    ],
    "themeSkills": [
      {
        "tag": "蟲",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "關都",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "主角",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "真新鎮",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        96,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        12,
        74,
        131,
        362,
        410,
        458,
        602
      ],
      "def": [
        10,
        31,
        49,
        126,
        142,
        158,
        206
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spe": [
        15,
        61,
        103,
        268,
        304,
        340,
        448
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 120
    },
    "moves": [
      {
        "id": 641,
        "name": "猛撲",
        "desc": "降低對手的攻擊１階段。",
        "group": "move",
        "type": "bug",
        "cat": "phys",
        "power": 80,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -3
          }
        ],
        "notes": "「威力超級猛烈的毒針」的三倍降階已直接套用；三倍威力記在該被動技能上。"
      },
      {
        "id": 19021,
        "name": "防禦強化Ｇ",
        "desc": "提高我方全體拍組的防禦２階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2,
            "chance": 1
          }
        ]
      },
      {
        "id": 6237,
        "name": "凶毒之雙針",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】無連續攻擊２次。攻擊必定會命中。讓對手陷入劇毒狀態。有５０％的機率會讓對手陷入畏縮狀態。有５０％的機率會讓對手陷入混亂狀態。有５０％的機率會讓對手陷入束縛狀態。首次使出此招式攻擊成功時，會將領域變成ＥＸ玉蟲領域。（ＥＸ玉蟲領域會提高蟲屬性的攻擊的威力。）",
        "group": "buddy",
        "type": "bug",
        "cat": "phys",
        "power": 310,
        "acc": 0,
        "gauge": 3,
        "uses": 3,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic",
            "chance": 1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.5
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 0.5
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap",
            "chance": 0.5
          }
        ],
        "opensOnceStatRaised": "atk",
        "hits": 2,
        "onFirstHit": [
          {
            "op": "zone",
            "type": "bug",
            "ex": true
          }
        ]
      },
      {
        "id": 10176,
        "name": "愛因人而異！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。提高我方的攻擊４階段。提高我方的擊中要害率３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 66400,
      "name": "從常青森林就相伴左右之蟲之衝擊",
      "desc": "變成超級大針蜂直到對戰結束。",
      "group": "sync",
      "type": "bug",
      "cat": "phys",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "oppAll",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "noSpread": true,
      "notes": "「威力超級猛烈的毒針」讓拍組招式攻擊全體且威力不降低，已直接套用。"
    },
    "max": null,
    "passives": [
      {
        "id": 99050201,
        "name": "威力超級猛烈的毒針",
        "desc": "讓自己的「猛撲」的威力變成３倍。當「猛撲」的追加效果降低對手的能力時，會讓能力降低的階段變成３倍。拍組招式的攻擊對象會變成全體。受到此被動技能效果影響的拍組招式的攻擊，即使對象為複數，威力也不會降低。",
        "notes": "三倍降階和拍組招式全體化已直接套用在招式上。三倍威力以 +200% 計入加算（pasionavi 與 PoMaTools 都這樣算）。",
        "power": [
          {
            "scope": "move",
            "moveId": 641,
            "value": 2
          }
        ]
      },
      {
        "id": 18130606,
        "name": "首次拍組招式後速度↑Ｇ６",
        "desc": "首次使出拍組招式時，會提高我方全體拍組的速度６階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 6,
                "chance": 1
              }
            ]
          }
        ]
      },
      {
        "id": 13086701,
        "name": "依我方速度升幅威力↑",
        "desc": "當我方的速度提高得越多，該我方拍組的招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "perStage": 0.05,
            "stat": "spe",
            "cap": 0.3
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1001700300,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1001700301,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1001700302,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1001700303,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1001700304,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1001700305,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1001700306,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 66400,
        "value": 30,
        "name": "從常青森林就相伴左右之蟲之衝擊：威力+30"
      },
      {
        "cell": 1001700307,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 66400,
        "value": 30,
        "name": "從常青森林就相伴左右之蟲之衝擊：威力+30"
      },
      {
        "cell": 1001700308,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 0,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 66400,
        "value": 30,
        "name": "從常青森林就相伴左右之蟲之衝擊：威力+30"
      },
      {
        "cell": 1001700309,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1001700310,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "passive",
        "name": "攻擊下降無效",
        "effect": {
          "statImmune": [
            "atk"
          ]
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1001700311,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 641,
        "value": 3,
        "name": "猛撲：威力+3"
      },
      {
        "cell": 1001700312,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 641,
        "value": 3,
        "name": "猛撲：威力+3"
      },
      {
        "cell": 1001700313,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "moveId": 641,
        "kind": "passive",
        "name": "猛撲：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 641,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001700314,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "玉蟲領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為玉蟲領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1001700315,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 641,
        "value": 3,
        "name": "猛撲：威力+3"
      },
      {
        "cell": 1001700316,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "命中時防禦下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ],
              "moveId": 6237
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的防禦１階段。"
      },
      {
        "cell": 1001700317,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "玉蟲領域時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "zone",
                "type": "bug"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為玉蟲領域時，會提高招式的威力。"
      },
      {
        "cell": 1001700318,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1001700319,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1001700320,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1001700321,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1001700322,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6237,
        "value": 2,
        "name": "凶毒之雙針：威力+2"
      },
      {
        "cell": 1001700323,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6237,
        "value": 2,
        "name": "凶毒之雙針：威力+2"
      },
      {
        "cell": 1001700324,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6237,
        "value": 2,
        "name": "凶毒之雙針：威力+2"
      },
      {
        "cell": 1001700325,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "玉蟲領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "bug"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為玉蟲領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1001700326,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1001700327,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "玉蟲領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "bug",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成玉蟲領域的瞬間在場上時，會延長玉蟲領域的持續時間。"
      },
      {
        "cell": 1001700328,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊提升時拍組招式威力提升５",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "selfStatUp",
                "stat": "atk"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當自己的攻擊提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1001700329,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1001700330,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1001700331,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1001700332,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1001700333,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6237,
        "value": 2,
        "name": "凶毒之雙針：威力+2"
      },
      {
        "cell": 1001700334,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6237,
        "value": 2,
        "name": "凶毒之雙針：威力+2"
      },
      {
        "cell": 1001700335,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1001700336,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6237,
        "kind": "passive",
        "name": "凶毒之雙針：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6237,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001700337,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "moveId": 10176,
        "kind": "passive",
        "name": "愛因人而異！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10176,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10176,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001700338,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時速度提升Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1001700339,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手妨害狀態時拍組招式提升９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "targetInterference"
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1001700340,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1001700341,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1001700342,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 641,
        "value": 3,
        "name": "猛撲：威力+3"
      },
      {
        "cell": 1001700343,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 641,
        "value": 3,
        "name": "猛撲：威力+3"
      },
      {
        "cell": 1001700344,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1001700345,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 19021,
        "kind": "passive",
        "name": "防禦強化Ｇ：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19021,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001700346,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "moveId": 19021,
        "kind": "passive",
        "name": "防禦強化Ｇ：招式後防禦提升Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的防禦１階段。"
      },
      {
        "cell": 1001700347,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1001700348,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時攻擊提升２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1001700349,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 66400,
        "value": 25,
        "name": "從常青森林就相伴左右之蟲之衝擊：威力+25"
      },
      {
        "cell": 1001700350,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 66400,
        "value": 25,
        "name": "從常青森林就相伴左右之蟲之衝擊：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "key": "arcLucky12012502"
      },
      {
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "key": "arcLucky16030702"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
