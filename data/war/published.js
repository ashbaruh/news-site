/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-26T0644__yemen-202612260644.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-26T06:44:24+00:00",
   "window": {
    "from": "2026-12-25T06:44:24+00:00",
    "to": "2026-12-26T06:44:24+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612260644"
   },
   "summary": "הלחימה בין החות'ים לבין הקואליציה בהובלת סעודיה וכוחות הממשלה התימנית מסלימה במקביל במספר חזיתות. נרשמת פעילות אווירית והדדית שכוללת תקיפת מכליות דלק בנמלים, יירוטי כטב\"מים לעבר ריאד וקרבות קרקעיים נרחבים. החות'ים מהדקים את המצור סביב העיר תעז בעוד הצדדים ממשיכים לפגוע בתשתיות כלכליות ובנתיבי אספקה ימיים ויבשתיים.",
   "fronts": [
    {
     "name": "חזית החוף ונמל ראס עיסא (הים האדום)",
     "status": "תקיפות אוויריות נגד כלי שיט ואיומים על נמלים"
    },
    {
     "name": "חזית מחוז תעז",
     "status": "כיתור ומצור חות'י לצד חידוש הפצצות אוויריות"
    },
    {
     "name": "התווך האווירי תימן-סעודיה",
     "status": "שיגור כטב\"מים לעבר סעודיה ויירוטם, ותקיפות אוויריות סעודיות בתימן"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12260644-01",
     "title": "תקיפה אווירית נגד כלי שיט בנמל ראס עיסא",
     "summary": "כלי שיט שניסה לפרוק מטען דלק בנמל ראס עיסא שבמחוז חודיידה נפגע בתקיפה אווירית. גורמים חות'יים טענו כי התקיפה בוצעה בידי סעודיה והביאה להרג שני בני אדם ולפציעת עשרה, בעוד הצד הסעודי הכחיש פגיעה באזרחים.",
     "axis": "הים האדום וחוף תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T14:52:38+00:00",
     "last_update_at": "2026-12-25T20:43:34+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת לכלי השיט והיקף הנפגעים המלא",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-accuse-saudi-arabia-killing-two-attack-yemens-ras-isa-port",
       "published_at": "2026-12-25T20:43:34+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/vessel-struck-yemens-ras-isa-port",
       "published_at": "2026-12-25T14:52:38+00:00"
      }
     ],
     "places": [
      {
       "name": "ראס עיסא, תימן",
       "lat": 15.1885,
       "lon": 42.6625
      },
      {
       "name": "חודיידה, תימן",
       "lat": 14.7979,
       "lon": 42.9545
      }
     ]
    },
    {
     "id": "YEMEN-12260644-02",
     "title": "דיווח על הפלת כטב\"מים סעודיים באזור צנעא ומחוזות נוספים",
     "summary": "סוכנות הידיעות שבשליטת החות'ים דיווחה כי הופלו חמישה כטב\"מים סעודיים שפעלו מעל צנעא ומחוזות אחרים בתימן במהלך פרק זמן של שתים עשרה שעות.",
     "axis": "תימן מול סעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T20:43:34+00:00",
     "last_update_at": "2026-12-25T20:43:34+00:00",
     "what_is_not_verified": "אין אימות עצמאי להפלת חמשת הכטב\"מים מעבר להודעת סוכנות הידיעות החות'ית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-accuse-saudi-arabia-killing-two-attack-yemens-ras-isa-port",
       "published_at": "2026-12-25T20:43:34+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    },
    {
     "id": "YEMEN-12260644-03",
     "title": "התקדמות החות'ים והטלת מצור על העיר תעז",
     "summary": "כוחות החות'ים השתלטו על הר צבר המשקיף על תעז וכיתרו את כוחות הממשלה הנתמכים בידי סעודיה. במקביל דווח על חידוש תקיפות אוויריות באזור ועל קריאות רשמיות ומחאות לשבירת המצור.",
     "axis": "פנים תימן - תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T11:45:05+00:00",
     "last_update_at": "2026-12-25T21:51:18+00:00",
     "what_is_not_verified": "הטענה בדבר נפילה קרובה של העיר כולה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1402484",
       "published_at": "2026-12-25T21:51:18+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135886",
       "published_at": "2026-12-25T19:23:11+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158371",
       "published_at": "2026-12-25T15:17:42+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158367",
       "published_at": "2026-12-25T11:45:05+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      },
      {
       "name": "ג'בל צבר, תימן",
       "lat": 13.5828,
       "lon": 44.0805
      },
      {
       "name": "סיאון, תימן",
       "lat": 15.9441,
       "lon": 48.7926
      }
     ]
    },
    {
     "id": "YEMEN-12260644-04",
     "title": "יירוט כלי טיס בלתי מאויש של החות'ים בדרכו לריאד",
     "summary": "הקואליציה בהובלת סעודיה הודיעה כי מערכות ההגנה האווירית יירטו והשמידו כלי טיס בלתי מאויש ששוגר על ידי החות'ים לכיוון הבירה ריאד.",
     "axis": "תימן מול סעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T09:58:12+00:00",
     "last_update_at": "2026-12-25T11:53:10+00:00",
     "what_is_not_verified": "לא הוצגו פרטים על מיקום היירוט המדויק או שרידי הכטב\"ם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_04b9e1b601f5ef06",
       "url": "https://www.sabanew.net/viewstory/158369",
       "published_at": "2026-12-25T11:53:10+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_04b9e1b601f5ef06",
       "url": "https://www.newarab.com/news/jurf-al-sakhr-iraq-denies-reported-strike-kataeb-hezbollah",
       "published_at": "2026-12-25T09:58:12+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12260644-05",
     "title": "פעולות צבאיות נגד פעילי החות'ים",
     "summary": "הכוחות המזוינים של ממשלת תימן דיווחו על ביצוע 1,257 פעולות תקיפה שבהן נוטרלו 987 מפעילי התנועה החות'ית.",
     "axis": "פנים תימן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T12:37:42+00:00",
     "last_update_at": "2026-12-25T12:37:42+00:00",
     "what_is_not_verified": "מספרי הנפגעים והתקיפות מבוססים על הודעת צד לחימה אחד ללא אימות עצמאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_b742d76d4a03f3b7",
       "url": "https://www.sabanew.net/viewstory/158370",
       "published_at": "2026-12-25T12:37:42+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספר הנפגעים המדויק ורמת הנזק בתקיפה בנמל ראס עיסא",
    "טענת החות'ים על הפלת חמישה כטב\"מים סעודיים מעל צנעא ומחוזות נוספים",
    "מספרי האבדות והתקיפות שנמסרו על ידי צבא תימן (נטרול 987 פעילים ב-1,257 פעולות)",
    "ההערכה בדבר מועד נפילתה האפשרי של העיר תעז"
   ],
   "map": {
    "confidence": "low",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3028,
     "unit": "ILS",
     "change_pct": -0.18,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "תקיפת נמלים סעודיים בים האדום ודרישה לפינוי כלי שיט ועובדים",
      "יירוט כלי טיס סעודיים התוקפים מחוזות בתימן"
     ],
     "inferred": [
      "השלמת כיבוש העיר תעז כדי לבסס שליטה במרכזים כלכליים",
      "הבטחת נתיבי אספקת דלק דרך נמל ראס עיסא למרות המגבלות והפיקוח"
     ],
     "forecast": [
      "המשך ניסיונות תקיפה ושיגור כטב\"מים לעבר תשתיות ונמלים בסעודיה"
     ]
    },
    {
     "actor": "הקואליציה בהובלת סעודיה וממשלת תימן",
     "declared": [
      "מניעת הברחות ואספקה בלתי מורשית לנמלים בשליטת החות'ים ללא אישור האו\"ם",
      "הגנה על שטח סעודיה ויירוט איומים אוויריים הנורים לעבר הבירה ריאד",
      "שבירת המצור שמשליטים החות'ים על העיר תעז"
     ],
     "inferred": [
      "פגיעה במקורות האנרגיה והיכולות המבצעיות של החות'ים בקו החוף",
      "בלימת ההתקדמות הקרקעית של החות'ים באזור תעז באמצעות סיוע אווירי"
     ],
     "forecast": [
      "הגברת הלחץ הצבאי והמבצעי סביב נמלי החוף המערבי של תימן"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1402484",
     "accessed_at": "2026-12-26T06:44:24+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-accuse-saudi-arabia-killing-two-attack-yemens-ras-isa-port",
     "accessed_at": "2026-12-26T06:44:24+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/jurf-al-sakhr-iraq-denies-reported-strike-kataeb-hezbollah",
     "accessed_at": "2026-12-26T06:44:24+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158370",
     "accessed_at": "2026-12-26T06:44:24+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135886",
     "accessed_at": "2026-12-26T06:44:24+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-25T17:28:28+00:00",
  "changes": {
   "YEMEN-12260644-01": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "תקיפה אווירית נגד כלי שיט בנמל ראס עיסא",
    "score": 1.0
   },
   "YEMEN-12260644-02": {
    "kind": "new"
   },
   "YEMEN-12260644-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מחאות עממיות ודרישה להסרת המצור על תעז",
    "score": 1.0
   },
   "YEMEN-12260644-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "יירוט כלי טיס בלתי מאויש ששוגר לעבר ריאד",
    "score": 1.0
   },
   "YEMEN-12260644-05": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "מבצעים צבאיים נרחבים של כוחות ממשלת תימן נגד החות'ים",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-26T0633__iran-202612260633.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-26T06:33:00+00:00",
   "window": {
    "from": "2026-12-25T06:33:00+00:00",
    "to": "2026-12-26T06:33:00+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612260633"
   },
   "summary": "העימות בין איראן לבין ארצות הברית ובעלות בריתה מסלים בנתיבי השיט ובזירה האזורית, כאשר איראן מדווחת על פגיעות שיטתיות במכליות נפט במצר הורמוז ושלוחותיה בעיראק מבצעות ירי לעבר בסיסים אמריקאיים בכוויית. מנגד, הממשל האמריקני מציב איומים חריפים לפגיעה במשטר ומפעיל לחץ כלכלי הדוק דרך סנקציות אזוריות, בעוד בישראל נחשפות מחלוקות ביטחוניות ומשפטיות סביב יוזמות תקיפה קודמות באיראן.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ הפרסי",
     "status": "הסלמה ימית סביב תנועת מכליות נפט, איומים במיקוש וליווי צבאי של כלי שיט."
    },
    {
     "name": "חזית עיראק-כוויית",
     "status": "מיליציות פרו-איראניות מבצעות תקיפות כטב\"ם נגד נוכחות צבא ארה\"ב כפעולות תגמול הדדיות."
    },
    {
     "name": "חזית ישראל-איראן",
     "status": "דיונים פוליטיים וביטחוניים פנימיים בישראל סביב תקיפה צבאית באיראן והמשך ההיערכות המבצעית."
    },
    {
     "name": "חזית הסנקציות והלחץ המדיני-כלכלי",
     "status": "הידוק הגבלות פיננסיות וסנקציות בינלאומיות על איראן לצד תגמול הצהרתי ודיפלומטי של טהרן."
    }
   ],
   "events": [
    {
     "id": "IRAN-12260633-01",
     "title": "דיווחים על פגיעת מוקשים במכליות נפט במצר הורמוז",
     "summary": "הודעות של גורמי צבא ומשמרות המהפכה באיראן טוענות כי מספר מכליות נפט עלו באש ונפגעו ממוקשים ימיים במצר הורמוז, כאשר נטען שחלקן לוו על ידי מטוסי קרב אמריקניים.",
     "axis": "מצר הורמוז והמפרץ הפרסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T15:04:04+00:00",
     "last_update_at": "2026-12-26T05:32:55+00:00",
     "what_is_not_verified": "מספר כלי השיט שנפגעו בפועל שנוי במחלוקת מול גורמים בינלאומיים, ואין אימות עצמאי לשימוש במוקשים ימיים רגילים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86359071/Four-oil-tankers-hit-by-naval-mines-in-Strait-of-Hormuz-since",
       "published_at": "2026-12-26T05:32:55+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-tankers-hit-naval-mines-western-part-hormuz-irgc-says",
       "published_at": "2026-12-26T05:19:08+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/sks6gl3117e",
       "published_at": "2026-12-25T22:36:16+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-tankers-hit-mines-east-hormuz-iranian-navy-says",
       "published_at": "2026-12-25T22:26:26+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50721",
       "published_at": "2026-12-25T15:04:04+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12260633-02",
     "title": "תקיפת כטב\"ם נגד בסיס אמריקאי בכוויית בידי מיליציה עיראקית",
     "summary": "ארגון כתאאב חיזבאללה מעיראק קיבל אחריות לשיגור כלי טיס בלתי מאויש שפגע בבסיס צבאי אמריקאי בכוויית, כתגמול על תקיפות אמריקניות קודמות בעיראק.",
     "axis": "עיראק וכוויית מול ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T20:24:46+00:00",
     "last_update_at": "2026-12-25T22:36:16+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת וטענת הארגון להשגת כל היעדים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/sks6gl3117e",
       "published_at": "2026-12-25T22:36:16+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-backed-iraq-militia-says-it-attacked-us-base-kuwait",
       "published_at": "2026-12-25T20:46:27+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50727",
       "published_at": "2026-12-25T20:24:46+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12260633-03",
     "title": "דרישה בישראל לחקירת הוראת נתניהו לתקוף באיראן ערב חילופי שלטון",
     "summary": "שר הביטחון אביגדור ליברמן פנה ליועצת המשפטית לממשלה בדרישה לחקור האם ראש הממשלה לשעבר בנימין נתניהו פעל שלא כדין כשהורה לצבא להיערך לתקיפה באיראן ללא תיאום אמריקאי וללא האישורים הנדרשים.",
     "axis": "ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T14:22:45+00:00",
     "last_update_at": "2026-12-26T05:04:54+00:00",
     "what_is_not_verified": "המחלוקת העובדתית האם בוטלו ההכנות בפועל בידי שותפי הקואליציה הנכנסת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-defence-minister-seeks-probe-netanyahus-last-minute-iran-attack",
       "published_at": "2026-12-26T05:04:54+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/yokra15001051",
       "published_at": "2026-12-25T22:35:36+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hyw6qj3z7e",
       "published_at": "2026-12-25T14:22:45+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12260633-04",
     "title": "איומי טראמפ והצהרות על שליטה במשאבי איראן",
     "summary": "נשיא ארצות הברית דונלד טראמפ הצהיר במסיבת עיתונאים כי וושינגטון שולטת בנפט, במצר הורמוז ובנעשה באיראן, והזהיר כי השלטון בטהרן לא יחזיק מעמד אם לא ישנה את התנהלותו.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T07:46:16+00:00",
     "last_update_at": "2026-12-25T22:36:16+00:00",
     "what_is_not_verified": "מידת השליטה המעשית בשטח עליה הכריז הנשיא.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/sks6gl3117e",
       "published_at": "2026-12-25T22:36:16+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135856",
       "published_at": "2026-12-25T07:46:16+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12260633-05",
     "title": "איגרת משמרות המהפכה לאזרחי ארצות הברית",
     "summary": "משמרות המהפכה באיראן פרסמו איגרת לרגל חג המולד הממוענת לציבור בארה\"ב, שבה קראו להפסקת התמיכה במדיניות ישראל, גינו את המלחמה וטענו להתפשטות ההתנגדות למערב.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T16:53:48+00:00",
     "last_update_at": "2026-12-26T04:30:47+00:00",
     "what_is_not_verified": "נתוני הנפגעים והטענות המוצגות במסמך התעמולה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/your-vote-showed-you-are-repulsed-zionists-irgc-christmas-message",
       "published_at": "2026-12-26T04:30:47+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hywuiy3bxx",
       "published_at": "2026-12-25T16:53:48+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12260633-06",
     "title": "איומים איראניים על תשתיות בינה מלאכותית של ארה\"ב במפרץ",
     "summary": "דובר איראני איים כי המשטר יפגע במתקני ותשתיות בינה מלאכותית הקשורים לארצות הברית ברחבי המפרץ במקרה של חידוש פעולות הלחימה.",
     "axis": "ארה\"ב - איראן והמפרץ הפרסי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T22:13:39+00:00",
     "last_update_at": "2026-12-25T22:13:39+00:00",
     "what_is_not_verified": "רמת המוכנות ויכולת המימוש האופרטיבית של האיום.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/25/iran-threatens-us-ai-infrastructure-if-war-resumes-what-is-at-stake?traffic_source=rss",
       "published_at": "2026-12-25T22:13:39+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12260633-07",
     "title": "הגדרת הצי האוסטרלי כארגון טרור על ידי איראן",
     "summary": "משרד החוץ של איראן הכריז על הצי המלכותי האוסטרלי כארגון טרור, כצעד תגמול על החלטת קנברה לסווג את משמרות המהפכה כישות טרור בהתאם לחוק איראני מ-2019.",
     "axis": "הזירה הבינלאומית והסנקציות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-26T02:17:53+00:00",
     "last_update_at": "2026-12-26T02:17:53+00:00",
     "what_is_not_verified": "משמעות אופרטיבית מעבר להצהרה הדיפלומטית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-declares-australian-navy-terror-organisation-retaliation-irgc",
       "published_at": "2026-12-26T02:17:53+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12260633-08",
     "title": "טענות לשימוש בשבבים אמריקניים בכטב\"מים איראניים",
     "summary": "גורמי ביטחון בארצות הברית מסרו כי כלי טיס בלתי מאוישים איראניים שתקפו כוחות אמריקניים הכילו רכיבים ושבבים מתוצרת חברת אנבידיה שהושגו באמצעות רשתות הברחה חרף הסנקציות.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T07:41:51+00:00",
     "last_update_at": "2026-12-25T07:41:51+00:00",
     "what_is_not_verified": "נתיבי ההברחה המדויקים וזהות הגורמים המתווכים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135855",
       "published_at": "2026-12-25T07:41:51+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12260633-09",
     "title": "פגישת עדכון ביטחונית בין ראש הממשלה לראש האופוזיציה בישראל",
     "summary": "איזנקוט ונתניהו קיימו פגישת עדכון ביטחונית ממושכת בליווי המזכיר הצבאי שעסקה בנושא האיראני, בעקבות שיחות מדיניות של איזנקוט בארצות הברית.",
     "axis": "ישראל - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T10:20:11+00:00",
     "last_update_at": "2026-12-25T10:20:11+00:00",
     "what_is_not_verified": "תוכן השיחות המדויק לגבי המשך הפעולות מול איראן.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22140341",
       "published_at": "2026-12-25T10:20:11+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12260633-10",
     "title": "צעדים דיפלומטיים של טורקיה במסגרת הלחץ הכלכלי על איראן",
     "summary": "טורקיה ביטלה את רישיונם של שני בנקים הכפופים לסנקציות אמריקניות הקשורות לאיראן, כחלק מהמאמצים להגברת המצור הכלכלי על טהרן.",
     "axis": "הזירה הבינלאומית והסנקציות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-26T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-26T02:55:56+00:00",
     "last_update_at": "2026-12-26T02:55:56+00:00",
     "what_is_not_verified": "האם אנקרה תסכים לסגור את גבולותיה היבשתיים עם איראן בהמשך.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612262809",
       "published_at": "2026-12-26T02:55:56+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספר מכליות הנפט שנפגעו בפועל במצר הורמוז עקב פערים גדולים בין הדיווחים האיראניים למקורות המעקב הבינלאומיים.",
    "טענת איראן לשימוש במוקשים ימיים רגילים בתקיפות במצר הורמוז, כאשר בדיקות עצמאיות לא אימתו זאת.",
    "הדיווח הלא רשמי על גל מעצרים בבגדד של מפקדי מיליציות פרו-איראניות בידי שלטונות עיראק.",
    "מידת הנזק והפגיעה המדויקת של תקיפת הכטב\"ם על הבסיס האמריקאי בכוויית."
   ],
   "map": {
    "confidence": "medium",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3028,
     "unit": "ILS",
     "change_pct": -0.18,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "להרתיע את ארה\"ב וישראל מתקיפות צבאיות באמצעות איום על תשתיות מפרציות וטכנולוגיות.",
      "להביא לסיום התמיכה האמריקנית המוחלטת בישראל ולבטל את הסנקציות הכלכליות.",
      "לשמור על חופש פעולה ומעמד כוחות ההתנגדות בעיראק כבסיס לביטחון האזורי."
     ],
     "inferred": [
      "שיבוש מכוון של תנועת הנפט במצר הורמוז כדי להעלות את מחיר המלחמה עבור הקהילה הבינלאומית.",
      "שימוש בהצהרות פוליטיות ופנייה לדעת הקהל במערב כדי לערער את הלגיטימציה של פעולה צבאית נגדה."
     ],
     "forecast": [
      "המשך הטרדת כלי שיט בנתיבי המפרץ בד בבד עם הפעלת לחץ מדוד באמצעות מיליציות בעיראק.",
      "החרפת האיומים על מתקני אנרגיה וטכנולוגיה של מדינות המפרץ אם יוחרף הלחץ הצבאי."
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "שליטה בנתיבי הסחר, במצר הורמוז ובמשאבי הנפט של איראן כדי להכתיב שינוי התנהגות.",
      "השגת ניצחון ואיום בפגיעה בשרידות המשטר האיראני במקרה של המשך פעילות עוינת."
     ],
     "inferred": [
      "הידוק המצור הכלכלי הבינלאומי באמצעות כפיית סנקציות על מדינות שכנות כדוגמת טורקיה.",
      "סיכול רשתות הברחת רכיבים מתקדמים המשמשים לתעשיית הכטב\"מים האיראנית."
     ],
     "forecast": [
      "הגברת הליווי הצבאי והסיורים של כוחות חיל האוויר והצי במצר הורמוז.",
      "המשך תקיפות ממוקדות נגד מפקדי מיליציות ומשמרות המהפכה בעיראק."
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "טיפול באיום האיראני והיערכות לאפשרות של עימות ישיר ותקיפה צבאית."
     ],
     "inferred": [
      "שאיפה לתיאום מבצעי ומדיני מלא עם הממשל האמריקני כתנאי מועדף לפעולה רחבה.",
      "הסדרת סמכויות הפיקוד והחלטות היציאה למלחמה במישור הפוליטי והמשפטי הפנימי."
     ],
     "forecast": [
      "המשך הידוק שיתוף הפעולה המודיעיני והאסטרטגי מול וושינגטון בנושא האיראני.",
      "העמקת הבירור המוסדי והמשפטי סביב תהליכי קבלת ההחלטות לתקיפה באיראן."
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/25/iran-threatens-us-ai-infrastructure-if-war-resumes-what-is-at-stake?traffic_source=rss",
     "accessed_at": "2026-12-26T06:33:00+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/iran-backed-iraq-militia-says-it-attacked-us-base-kuwait",
     "accessed_at": "2026-12-26T06:33:00+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612262809",
     "accessed_at": "2026-12-26T06:33:00+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86359071/Four-oil-tankers-hit-by-naval-mines-in-Strait-of-Hormuz-since",
     "accessed_at": "2026-12-26T06:33:00+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22140341",
     "accessed_at": "2026-12-26T06:33:00+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-declares-australian-navy-terror-organisation-retaliation-irgc",
     "accessed_at": "2026-12-26T06:33:00+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135855",
     "accessed_at": "2026-12-26T06:33:00+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50727",
     "accessed_at": "2026-12-26T06:33:00+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hywuiy3bxx",
     "accessed_at": "2026-12-26T06:33:00+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-25T17:22:07+00:00",
  "changes": {
   "IRAN-12260633-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פיצוצים ושריפות בשתי מכליות נפט במצר הורמוז",
    "score": 1.0
   },
   "IRAN-12260633-02": {
    "kind": "new"
   },
   "IRAN-12260633-03": {
    "kind": "new"
   },
   "IRAN-12260633-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "אזהרות נשיא ארה\"ב בדבר שליטה בנפט האיראני ובמצר הורמוז",
    "score": 1.0
   },
   "IRAN-12260633-05": {
    "kind": "new"
   },
   "IRAN-12260633-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "איומי משמרות המהפכה בפגיעה בתשתיות בינה מלאכותית ונכסים אמריקניים",
    "score": 0.65
   },
   "IRAN-12260633-07": {
    "kind": "new"
   },
   "IRAN-12260633-08": {
    "kind": "same",
    "from": "assessment",
    "to": "assessment",
    "prev": "איתור רכיבי טכנולוגיה אמריקניים בכלי טיס בלתי מאוישים איראניים",
    "score": 1.0
   },
   "IRAN-12260633-09": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "עדכון ביטחוני בישראל סביב האיום האיראני",
    "score": 1.0
   },
   "IRAN-12260633-10": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-26T0640__ukraine-202612260640.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-26T06:40:48+00:00",
   "window": {
    "from": "2026-12-25T06:40:48+00:00",
    "to": "2026-12-26T06:40:48+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612260640"
   },
   "summary": "הפוגת חג המולד הזמנית בין רוסיה לאוקראינה פקעה, ולוותה בהאשמות הדדיות נרחבות על הפרות לאורך קווי המגע. מיד עם תום ההפוגה חידשה רוסיה תקיפות טילים בליסטיים וכטב\"מים לעבר יעדי תשתית ואזורי מגורים בקייב ובמחוזות נוספים. במקביל נרשמה מתיחות ביטחונית ישירה עם נאט\"ו בעקבות יירוט טיל רוסי וחשד לחדירת כלי טיס במרחב האווירי של פינלנד.",
   "fronts": [
    {
     "name": "העורף האוקראיני וקייב",
     "status": "תקיפות טילים בליסטיים וכטב\"מים רוסיים על תשתיות ומבני מגורים"
    },
    {
     "name": "חזית דונצק ומזרח אוקראינה",
     "status": "המשך פעולות לחימה, הפגזות ושימוש ברחפנים בקו המגע סביב דרוז'קיבקה"
    },
    {
     "name": "מחוז זפוריז'יה והדרום",
     "status": "תקיפות ארטילריה ותקיפות אוויריות רוסיות על עשרות יישובים"
    },
    {
     "name": "חצי האי קרים והגזרה הימית",
     "status": "שיבושים מתמשכים בתנועה על גשר קרים והלאמת רכוש על ידי השלטון הרוסי"
    },
    {
     "name": "המרחב האווירי בפינלנד ובמדינות הנורדיות",
     "status": "יירוט טיל שיוט רוסי ואירועי חדירה למרחב האווירי של מדינת נאט\"ו"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12260640-01",
     "title": "תקיפת טילים רוסית על קייב עם סיום הפסקת האש",
     "summary": "כוחות רוסיים שיגרו מתקפת טילים בליסטיים לעבר קייב כשעה לאחר פקיעת הפסקת אש בת 48 שעות, פגעו במתקן תשתית ובבניין מגורים, גרמו לניתוקי מים וחשמל ולפציעת לפחות 11 בני אדם.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T22:01:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T22:08:00+00:00",
     "last_update_at": "2026-12-26T05:18:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199020-at-least-11-injured-in-russian-missile-attack-on-kyiv-water-supply-disrupted-in-several-districts.html",
       "published_at": "2026-12-26T05:18:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/26/kyiv-hit-missiles-after-christmas-ceasefire-ends-russia",
       "published_at": "2026-12-26T05:10:34+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cqlyyvv34eydo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-26T04:59:12+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/26/8069473/",
       "published_at": "2026-12-26T02:43:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50730",
       "published_at": "2026-12-25T22:24:09+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russia-launches-ballistic-missile-at-kyiv-shortly-after-christmas-ceasefire-ends/",
       "published_at": "2026-12-25T22:21:48+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/26/8069469/",
       "published_at": "2026-12-25T22:08:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      }
     ]
    },
    {
     "id": "UKRAINE-12260640-02",
     "title": "האשמות הדדיות על הפרות של הפסקת האש לחג המולד",
     "summary": "הפסקת האש בת 48 השעות הסתיימה, כאשר המטה הכללי של צבא אוקראינה טען כי רוסיה הפרה אותה מעל 7,300 פעמים ברחבי המדינה, בעוד משרד ההגנה הרוסי טען לאלפי הפרות מצד אוקראינה.",
     "axis": "הלחימה בחזית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T13:14:15+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T13:14:15+00:00",
     "last_update_at": "2026-12-26T06:20:00+00:00",
     "what_is_not_verified": "היקף ההפרות המדויק ומספרי הנפגעים של שני הצדדים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199027-russia-breaches-48hour-ceasefire-more-than-7300-times-ukraines-general-staff-says.html",
       "published_at": "2026-12-26T06:20:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/26/8069475/",
       "published_at": "2026-12-26T04:40:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/25/russian-attacks-ukraine-christmas-truce-violations",
       "published_at": "2026-12-25T21:54:32+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-drone-attack-injures-at-least-3-in-kherson-oblast-despite-ceasefire-officials-say/",
       "published_at": "2026-12-25T16:06:41+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/25/the-christmas-ceasefire-enters-its-second-day-russia-and-ukraine-accuse-each-other-of-violations-but-there-have-been-no-large-scale-strikes",
       "published_at": "2026-12-25T13:14:15+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12260640-03",
     "title": "תקיפות רוסיות במחוז זפוריז'יה",
     "summary": "כוחות רוסיים ביצעו מאות תקיפות באזור זפוריז'יה, כולל תקיפות אוויריות על העיר זפוריז'יה עצמה, שהובילו להרג אישה קשישה ולפציעת שני גברים.",
     "axis": "חזית הדרום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-26T05:15:00+00:00",
     "last_update_at": "2026-12-26T05:15:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/26/8069476/",
       "published_at": "2026-12-26T05:15:00+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-12260640-04",
     "title": "יירוט טיל שיוט רוסי וחשד לחדירת מטוס במרחב האווירי של פינלנד",
     "summary": "פינלנד דיווחה כי יירטה טיל שיוט רוסי מדגם קה-101 במרחבה האווירי ליד פיהטיפודס, ובהמשך זיהתה חשד להפרה נוספת בידי מטוס צבאי רוסי באזור מפרץ פינלנד ליד פורבו.",
     "axis": "ביטחון אירופי והתרחבות העימות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T12:38:08+00:00",
     "last_update_at": "2026-12-26T03:14:49+00:00",
     "what_is_not_verified": "האם הפרת המרחב על ידי המטוס הייתה מכוונת ומה היו נסיבות מסלול הטיל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/26/ukraine-war-briefing-finland-reports-new-suspected-airspace-russian-violation",
       "published_at": "2026-12-26T03:14:49+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/25/nato-bolster-defences-suspected-russian-missile-shot-down-over-finland",
       "published_at": "2026-12-25T22:54:57+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/25/8069468/",
       "published_at": "2026-12-25T21:55:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50722",
       "published_at": "2026-12-25T16:15:40+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/object-shot-down-in-finnish-airspace-highly-likely-russian-kh-101-cruise-missile-stubb-says/",
       "published_at": "2026-12-25T14:10:37+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/25/finland-says-it-shot-down-a-russian-missile-the-first-time-it-has-fired-on-a-hostile-target-within-its-borders-since-world-war-ii",
       "published_at": "2026-12-25T12:38:08+00:00"
      }
     ],
     "places": [
      {
       "name": "פיהטיפודס, פינלנד",
       "lat": 63.3706,
       "lon": 25.5755
      },
      {
       "name": "פורבו, פינלנד",
       "lat": 60.3944,
       "lon": 25.662
      }
     ]
    },
    {
     "id": "UKRAINE-12260640-05",
     "title": "הצהרת צרפת ונאט\"ו על הגברת הלחץ על רוסיה",
     "summary": "צרפת הודיעה על כוונתה להגביר את התמיכה באוקראינה ולהחריף את הלחץ על רוסיה בעקבות תקריות הטילים בפינלנד, ונאט\"ו הודיעה על חיזוק ההגנה באגף המזרחי.",
     "axis": "סיוע בינלאומי ומדיניות חוץ",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T22:54:57+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T22:54:57+00:00",
     "last_update_at": "2026-12-26T05:39:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4199021-france-vows-to-step-up-pressure-on-russia-support-for-ukraine-following-incident-in-finland.html",
       "published_at": "2026-12-26T05:39:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/25/nato-bolster-defences-suspected-russian-missile-shot-down-over-finland",
       "published_at": "2026-12-25T22:54:57+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12260640-06",
     "title": "פתיחה וסגירה מחדש של תנועת הרכבים בגשר קרים",
     "summary": "השלטונות הרוסיים חידשו את תנועת כלי הרכב על גשר קרים במתכונת זמנית לאחר שנפגע בתקיפות קודמות, אך סגרו אותו מחדש תוך שעות ספורות.",
     "axis": "חצי האי קרים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T13:37:33+00:00",
     "last_update_at": "2026-12-25T15:13:12+00:00",
     "what_is_not_verified": "מהות המתווה הזמני המדויק של הנסיעה בגשר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russia-reopens-then-closes-crimean-bridge-to-car-traffic-within-hours/",
       "published_at": "2026-12-25T15:13:12+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/25/russia-reopens-crimean-bridge-to-car-traffic-under-unspecified-temporary-scheme-what-that-means-is-unclear-a-span-of-the-bridge-s-road-section-is-completely-destroyed",
       "published_at": "2026-12-25T13:37:33+00:00"
      }
     ],
     "places": [
      {
       "name": "גשר קרים, קרים",
       "lat": 45.2786,
       "lon": 36.5393
      }
     ]
    },
    {
     "id": "UKRAINE-12260640-07",
     "title": "שימוש ברחפן אוקראיני כבד בקו החזית בדרוז'קיבקה",
     "summary": "כוחות אוקראינים השתמשו ברחפן כבד כדי להעביר עץ חג מולד לחיילים המוצבים בעמדות קו החזית.",
     "axis": "חזית המזרח",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T20:50:18+00:00",
     "last_update_at": "2026-12-25T20:50:18+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135891",
       "published_at": "2026-12-25T20:50:18+00:00"
      }
     ],
     "places": [
      {
       "name": "דרוז'קיבקה, אוקראינה",
       "lat": 48.6199,
       "lon": 37.5249
      }
     ]
    },
    {
     "id": "UKRAINE-12260640-08",
     "title": "החרמת יקבים וכרמים בחצי האי קרים הכבוש",
     "summary": "שלטונות הכיבוש הרוסיים בחצי האי קרים הודיעו על הלאמה ותפיסה של שלושה יקבים נוספים, שטחי כרמים ומתקן ייצור שאינו גמור תחת החוק הרוסי.",
     "axis": "השטחים הכבושים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-26T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-26T01:37:00+00:00",
     "last_update_at": "2026-12-26T01:37:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-society/4198907-russian-occupation-authorities-nationalise-three-wineries-vineyards-and-unfinished-production-facility-in-crimea.html",
       "published_at": "2026-12-26T01:37:00+00:00"
      }
     ],
     "places": [
      {
       "name": "חצי האי קרים",
       "lat": 45.2835,
       "lon": 34.2008
      }
     ]
    }
   ],
   "not_verified": [
    "מספר הפרות הפסקת האש המדויק שנטען על ידי הצבא האוקראיני או משרד ההגנה הרוסי",
    "הדיווחים של מקורות ביטחון רוסיים על תעריפי מתן פטור מגיוס באוקראינה",
    "טענות בנוגע ליירוט תקיפות באמצעות מערכות בינה מלאכותית ושיחות עבר בין זלנסקי לסטארמר",
    "טענות בדבר מעורבות מודיעין צבאי רוסי בפיצוצים במפעל התחמושת בסרביה",
    "נתוני הנפגעים והאבדות של הצבא הרוסי כפי שמפרסם המטה הכללי האוקראיני"
   ],
   "map": {
    "confidence": "high",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "אירו/דולר",
     "value": 1.0695,
     "unit": "USD",
     "change_pct": 0.16,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "שמירה על הפסקת האש תוך מתן מענה להפרות אוקראיניות",
      "הלאמת נכסים ותשתיות בשטחים שבשליטתה"
     ],
     "inferred": [
      "שחיקת רשת החשמל, המים והאנרגיה של אוקראינה בחורף",
      "בחינת יכולות התגובה של ברית נאט\"ו לאורך הגבול המזרחי"
     ],
     "forecast": [
      "המשך שיגורי טילים לעבר ערי מפתח באוקראינה",
      "התמשכות הלחימה והיערכות כלכלית וצבאית לעימות ממושך"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "תיעוד הפרות רוסיות של הפסקות האש והגנה על יישובי קו העימות",
      "צורך דחוף במערכות הגנה אווירית מתקדמות כגון טילי פטריוט"
     ],
     "inferred": [
      "שימור תמיכת המערב ואספקת מיירטים לנוכח התקיפות על הבירה",
      "המשך פגיעה בנתיבי אספקה רוסיים באזור גשר קרים"
     ],
     "forecast": [
      "דריכות מוגברת לקראת תקיפות נוספות על תשתיות מים ואנרגיה",
      "העמקת התלות הכלכלית והצבאית בסיוע בינלאומי"
     ]
    },
    {
     "actor": "מדינות המערב ונאט\"ו",
     "declared": [
      "חיזוק ההגנה באגף המזרחי של נאט\"ו בעקבות התקרית בפינלנד",
      "הגברת הסנקציות והלחץ המדיני על רוסיה לתמיכה באוקראינה"
     ],
     "inferred": [
      "מניעת זליגה ישירה של העימות לשטח הברית תוך הפגנת נחישות בהגנה אווירית",
      "המשך מתן תמיכה כספית ואזרחית לייצוב הכלכלה האוקראינית"
     ],
     "forecast": [
      "תגבור סיורים ומערכות גילוי במרחב הים הבלטי והגבולות הנורדיים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cqlyyvv34eydo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-26T06:40:48+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/25/nato-bolster-defences-suspected-russian-missile-shot-down-over-finland",
     "accessed_at": "2026-12-26T06:40:48+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/russia-reopens-then-closes-crimean-bridge-to-car-traffic-within-hours/",
     "accessed_at": "2026-12-26T06:40:48+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/25/russia-reopens-crimean-bridge-to-car-traffic-under-unspecified-temporary-scheme-what-that-means-is-unclear-a-span-of-the-bridge-s-road-section-is-completely-destroyed",
     "accessed_at": "2026-12-26T06:40:48+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/25/8069468/",
     "accessed_at": "2026-12-26T06:40:48+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135891",
     "accessed_at": "2026-12-26T06:40:48+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50722",
     "accessed_at": "2026-12-26T06:40:48+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-society/4198907-russian-occupation-authorities-nationalise-three-wineries-vineyards-and-unfinished-production-facility-in-crimea.html",
     "accessed_at": "2026-12-26T06:40:48+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-25T17:26:32+00:00",
  "changes": {
   "UKRAINE-12260640-01": {
    "kind": "possible",
    "prev": "קריאה להארכת הפסקת האש לפרק זמן של שבועיים",
    "score": 0.467
   },
   "UKRAINE-12260640-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפסקת האש הזמנית לחג המולד וטענות להפרות הדדיות בקו המגע",
    "score": 1.0
   },
   "UKRAINE-12260640-03": {
    "kind": "new"
   },
   "UKRAINE-12260640-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "יירוט טיל שיוט רוסי בשמי פינלנד ותגובות בינלאומיות",
    "score": 1.0
   },
   "UKRAINE-12260640-05": {
    "kind": "new"
   },
   "UKRAINE-12260640-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פתיחה וסגירה מהירה של תנועת רכבים על גשר קרים",
    "score": 1.0
   },
   "UKRAINE-12260640-07": {
    "kind": "new"
   },
   "UKRAINE-12260640-08": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-26T0656__north-202612260656.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-26T06:56:12+00:00",
   "window": {
    "from": "2026-12-25T06:56:12+00:00",
    "to": "2026-12-26T06:56:12+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612260656"
   },
   "summary": "הגזרה הצפונית מאופיינת בפעילות קרקעית ישראלית להשמדת מתחמי תת-קרקע של חזבאללה בסמוך לגבול, במקביל למתיחות שלטונית פנימית חריפה ועימותים סביב מוסדות הממשל בביירות. בסוריה, המשטר החדש פועל לביסוס סמכותו באמצעות מעצר קצינים בכירים ממשטר אסד, בעוד מטעני חבלה מתפוצצים בבירה ומגעים מתקיימים לגבי עתיד הבסיסים הרוסיים במדינה. במקביל, כוחות צה\"ל ממשיכים בפעולות נקודתיות באזור קוניטרה שבדרום סוריה.",
   "fronts": [
    {
     "name": "דרום לבנון",
     "status": "מבצעים הנדסיים ממוקדים של צה\"ל לנטרול תשתיות ומנהרות חזבאללה"
    },
    {
     "name": "ביירות ופנים לבנון",
     "status": "חיכוך פוליטי חריף, התחדשות עימותים וקולות ירי בסמוך למטה הממשלה"
    },
    {
     "name": "דמשק ודרום סוריה",
     "status": "חוסר יציבות ביטחוני הכולל פיגועי מטענים ופעילות סיכול ומעצרים נגד אנשי משטר אסד"
    }
   ],
   "events": [
    {
     "id": "NORTH-12260656-01",
     "title": "השמדת חמישה תוואים תת-קרקעיים של חזבאללה בדרום לבנון",
     "summary": "כוחות צה\"ל השלימו מבצע הנדסי שנמשך כשבועיים והשמידו חמישה תוואי מנהרות ומפקדות תת-קרקעיות של חזבאללה, כולל תוואי באורך של מעל 150 מטרים הממוקם מצפון לזרעית.",
     "axis": "ישראל–לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T11:58:31+00:00",
     "last_update_at": "2026-12-25T12:04:49+00:00",
     "what_is_not_verified": "היקף הנזק המדויק ומספר התשתיות המלא שנפגעו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25901",
       "published_at": "2026-12-25T12:04:49+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/defense/article/22140832",
       "published_at": "2026-12-25T11:59:21+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/bks67cj117g",
       "published_at": "2026-12-25T11:58:35+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383967770",
       "published_at": "2026-12-25T11:58:31+00:00"
      }
     ],
     "places": [
      {
       "name": "זרעית, ישראל",
       "lat": 33.0996,
       "lon": 35.2886
      }
     ]
    },
    {
     "id": "NORTH-12260656-02",
     "title": "התחדשות עימותים וקולות ירי בסמוך למטה הממשלה בביירות",
     "summary": "עימותים מחודשים וירי נשמעו בקרבת מטה הממשלה הלבנונית בעיר ביירות, על רקע מתיחות פוליטית והפגנות במדינה.",
     "axis": "לבנון פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T22:45:30+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T22:45:30+00:00",
     "last_update_at": "2026-12-25T22:45:30+00:00",
     "what_is_not_verified": "זהות המשתתפים בירי ומספר הנפגעים בעימותים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1402487",
       "published_at": "2026-12-25T22:45:30+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-12260656-03",
     "title": "מעצר סגן שר ההגנה לשעבר של משטר אסד ובנו בסוריה",
     "summary": "כוחות הביטחון הפנימי בסוריה עצרו את טלאל תלאס, לשעבר סגן שר ההגנה וסגן הרמטכ\"ל של משטר אסד, יחד עם בנו מוסטפא ששירת בדיוויזיה 4, והעבירו אותם להמשך חקירה והליכים משפטיים.",
     "axis": "סוריה פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T15:42:21+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T15:42:21+00:00",
     "last_update_at": "2026-12-26T02:51:45+00:00",
     "what_is_not_verified": "סעיפי האישום המדויקים ומיקום המעצר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/syrias-assad-era-deputy-defence-minister-son-arrested",
       "published_at": "2026-12-26T02:51:45+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syria-arrests-former-assad-regime-deputy-defense-minister-and-son/4171191",
       "published_at": "2026-12-25T15:42:21+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12260656-04",
     "title": "פיצוץ מונית בשכונת אל-מזה בדמשק וגינויים דיפלומטיים",
     "summary": "מטען חבלה התפוצץ בתוך מונית בשכונת אל-מזה 86 במערב דמשק, וגרם למותם של שלושה בני אדם ולפציעתם של שבעה נוספים; מדינות באזור כולל טורקיה גינו את האירוע.",
     "axis": "סוריה פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T12:15:00+00:00",
     "last_update_at": "2026-12-25T16:33:37+00:00",
     "what_is_not_verified": "הגורם האחראי להנחת המטען",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/qatari-emir-condemns-damascus-blast-in-call-with-syrian-president/4171230",
       "published_at": "2026-12-25T16:33:37+00:00"
      },
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/arab-states-condemn-damascus-mezzeh-blast-back-syrias-stability/",
       "published_at": "2026-12-25T15:30:04+00:00"
      },
      {
       "source_id": "src_dailysabah",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.dailysabah.com/politics/turkiye-condemns-damascus-bombing-reiterates-support-for-syria/news",
       "published_at": "2026-12-25T12:15:00+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    },
    {
     "id": "NORTH-12260656-05",
     "title": "דיווח על חטיפת שלושה אזרחים בדרום סוריה בידי כוחות ישראליים",
     "summary": "כלי תקשורת רשמיים בסוריה דיווחו כי כוחות צה\"ל ביצעו חדירה לעיירה במחוז קוניטרה בסמוך לגבול רמת הגולן ועצרו שלושה מקומיים.",
     "axis": "ישראל–סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T16:15:09+00:00",
     "last_update_at": "2026-12-25T16:15:09+00:00",
     "what_is_not_verified": "אישור רשמי ישראלי לאירוע או זהות העצורים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-forces-abduct-3-people-in-southern-syria-state-media-report/4171218",
       "published_at": "2026-12-25T16:15:09+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12260656-06",
     "title": "תלונה משפטית בארגנטינה נגד חייל צה\"ל על פעילות בבינת ג'בייל",
     "summary": "ארגון הינד רג'ב הגיש תלונה פלילית בארגנטינה בדרישה לחקור חייל מחטיבת הצנחנים ששהה במדינה, בטענה למעורבות בהרס תשתיות ומבנים בבינת ג'בייל שבדרום לבנון.",
     "axis": "ישראל–לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-26T01:00:46+00:00",
     "last_update_at": "2026-12-26T01:00:46+00:00",
     "what_is_not_verified": "תגובת הרשויות בארגנטינה או פתיחה בהליך רשמי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-soldier-faces-war-crimes-complaint-argentina-over-southern",
       "published_at": "2026-12-26T01:00:46+00:00"
      }
     ],
     "places": [
      {
       "name": "בינת ג'בייל, לבנון",
       "lat": 33.1195,
       "lon": 35.4328
      }
     ]
    },
    {
     "id": "NORTH-12260656-07",
     "title": "מגעים בין סוריה לרוסיה על עתיד הנוכחות הצבאית בבסיסי חמימים וטרטוס",
     "summary": "משלחת סורית בראשות שר החוץ קיימה שיחות במוסקבה כדי לגבש הסכם להסדרת שיתוף הפעולה הצבאי וניהול הבסיסים בלטקיה ובנמל טרטוס בהתאם לריבונות הסורית.",
     "axis": "סוריה–רוסיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T15:58:56+00:00",
     "last_update_at": "2026-12-25T15:58:56+00:00",
     "what_is_not_verified": "מועד החתימה הסופי על ההסכם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/syria-russia-hold-talks-future-moscows-military-presence",
       "published_at": "2026-12-25T15:58:56+00:00"
      }
     ],
     "places": [
      {
       "name": "מוסקבה, רוסיה",
       "lat": 55.7505,
       "lon": 37.6175
      },
      {
       "name": "טרטוס, סוריה",
       "lat": 34.8936,
       "lon": 35.8852
      }
     ]
    },
    {
     "id": "NORTH-12260656-08",
     "title": "מתקפה מילולית של חזבאללה על נשיא לבנון בעקבות איומים ישראליים",
     "summary": "חבר המועצה המדינית של חזבאללה, ע'אלב אבו זינב, תקף בחריפות את הנשיא ג'וזף עון וטען כי הוא משתמש באיומים ישראליים מדומים כדי להפחיד את הציבור הלבנוני.",
     "axis": "לבנון פנים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T18:39:45+00:00",
     "last_update_at": "2026-12-25T18:39:45+00:00",
     "what_is_not_verified": "מהות האיומים הישראליים המדויקים שהוזכרו בדברי הנשיא",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/167437/",
       "published_at": "2026-12-25T18:39:45+00:00"
      }
     ],
     "places": [
      {
       "name": "בכרכי, לבנון",
       "lat": 33.9679,
       "lon": 35.6339
      }
     ]
    },
    {
     "id": "NORTH-12260656-09",
     "title": "אזהרה אמריקנית מפני ניסיון השתלטות של חזבאללה על מוסדות המדינה בלבנון",
     "summary": "פורסם כי ארצות הברית העבירה מסר לנשיא לבנון ג'וזף עון, המזהיר כי תתערב צבאית באופן ישיר אם חזבאללה ינסה להשתלט בכוח על מוסדות המדינה או לחזור על אירועי מאי 2008.",
     "axis": "ישראל–לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T15:17:35+00:00",
     "last_update_at": "2026-12-25T15:17:35+00:00",
     "what_is_not_verified": "אימות רשמי של הבית הלבן או נשיאות לבנון למסר זה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135883",
       "published_at": "2026-12-25T15:17:35+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    }
   ],
   "not_verified": [
    "טענת העיתון נדאא אל-וטן בדבר איום אמריקאי בהתערבות צבאית ישירה בלבנון",
    "דיווח סוכנות הידיעות הסורית על תפיסת שלושה אזרחים באזור קוניטרה בידי צה\"ל",
    "מידת ההתקדמות והפרטים הסופיים בהסכם על הבסיסים הרוסיים בחמימים וטרטוס",
    "זהות האחראים לפיצוץ המונית בשכונת אל-מזה 86 בדמשק"
   ],
   "map": {
    "confidence": "medium",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3028,
     "unit": "ILS",
     "change_pct": -0.18,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "השמדת תשתיות הטרור והתוואים התת-קרקעיים של חזבאללה באזור הגבול",
      "מניעת התבססות איומים קרובים מעבר לגבול הצפוני"
     ],
     "inferred": [
      "יצירת חיץ ביטחוני מפורז מתשתיות חזבאללה בקו המגע",
      "שמירה על חופש פעולה מודיעיני ומבצעי בדרום סוריה"
     ],
     "forecast": [
      "המשך פעולות ממוקדות לחשיפת והשמדת מצבורי נשק ותוואי תת-קרקע נוספים",
      "הגברת החיכוך המדיני מול תלונות משפטיות בינלאומיות"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "התנגדות ללחצים האמריקאיים והישראליים על המערכת הפוליטית בלבנון",
      "שלילת האיומים הישראליים והצגתם כניסיון הפחדה פנימי"
     ],
     "inferred": [
      "שימור מעמדו הפוליטי והחברתי בלבנון נוכח שחיקת יכולותיו הצבאיות",
      "בלימת ניסיונות הממשל הלבנוני להגביל את חופש הפעולה שלו"
     ],
     "forecast": [
      "החרפת העימותים הרטוריים והפגנות הכוח מול גורמי הממשל בביירות",
      "ניסיונות לשמר תשתיות הישרדות תת-קרקעיות הרחק מקו הגבול"
     ]
    },
    {
     "actor": "הממשל החדש בסוריה",
     "declared": [
      "מיצוי הדין עם בכירי המשטר הקודם האחראים לאלימות",
      "שמירה על הריבונות והשלמות הטריטוריאלית והסדרת היחסים עם רוסיה"
     ],
     "inferred": [
      "ייצוב שליטה ביטחונית בדמשק ודיכוי גורמים מערערים",
      "העברת מתקנים צבאיים ואזרחיים לידיים מקומיות תחת מגבלות כוח"
     ],
     "forecast": [
      "המשך חקירות ומעצרים של גורמי ביטחון לשעבר לצד מתיחות סביב פיגועים עירוניים",
      "הגעה להסדר מסגרת מחודש עם מוסקבה לצמצום נוכחות הבסיסים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/167437/",
     "accessed_at": "2026-12-26T06:56:12+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/israeli-forces-abduct-3-people-in-southern-syria-state-media-report/4171218",
     "accessed_at": "2026-12-26T06:56:12+00:00"
    },
    {
     "source_id": "src_dailysabah",
     "url": "https://www.dailysabah.com/politics/turkiye-condemns-damascus-bombing-reiterates-support-for-syria/news",
     "accessed_at": "2026-12-26T06:56:12+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/arab-states-condemn-damascus-mezzeh-blast-back-syrias-stability/",
     "accessed_at": "2026-12-26T06:56:12+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/defense/article/22140832",
     "accessed_at": "2026-12-26T06:56:12+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1402487",
     "accessed_at": "2026-12-26T06:56:12+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-soldier-faces-war-crimes-complaint-argentina-over-southern",
     "accessed_at": "2026-12-26T06:56:12+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syria-russia-hold-talks-future-moscows-military-presence",
     "accessed_at": "2026-12-26T06:56:12+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135883",
     "accessed_at": "2026-12-26T06:56:12+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25901",
     "accessed_at": "2026-12-26T06:56:12+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383967770",
     "accessed_at": "2026-12-26T06:56:12+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/bks67cj117g",
     "accessed_at": "2026-12-26T06:56:12+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-25T17:31:40+00:00",
  "changes": {
   "NORTH-12260656-01": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "השמדת מנהרות ותשתיות תת-קרקעיות של חזבאללה בדרום לבנון",
    "score": 1.0
   },
   "NORTH-12260656-02": {
    "kind": "new"
   },
   "NORTH-12260656-03": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "מעצר קצין לשעבר במשטר אסד ובנו בדמשק",
    "score": 0.65
   },
   "NORTH-12260656-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פיצוץ מונית בשכונת אל-מזה בדמשק",
    "score": 1.0
   },
   "NORTH-12260656-05": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "דיווח על לכידת שלושה אזרחים בדרום סוריה על ידי כוחות ישראליים",
    "score": 1.0
   },
   "NORTH-12260656-06": {
    "kind": "new"
   },
   "NORTH-12260656-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "שיחות מוסקבה-דמשק על המשך הנוכחות הצבאית הרוסית בסוריה",
    "score": 1.0
   },
   "NORTH-12260656-08": {
    "kind": "new"
   },
   "NORTH-12260656-09": {
    "kind": "same",
    "from": "assessment",
    "to": "initial",
    "prev": "אזהרה אמריקנית לחזבאללה מפני ניסיון השתלטות בלבנון",
    "score": 1.0
   }
  }
 }
};
