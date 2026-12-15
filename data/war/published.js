/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-15T1718__yemen-202612151718.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-15T17:18:01+00:00",
   "window": {
    "from": "2026-12-14T17:18:01+00:00",
    "to": "2026-12-15T17:18:01+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612151718"
   },
   "summary": "העימות בתימן וסביבתה מחריף עם תקיפות הדדיות בין החות'ים לבין סעודיה וכוחות הממשלה התימנית. החות'ים מגבירים את שיגורי הכטב\"מים והטילים לעבר ערי סעודיה ומטרות ממשל בעדן, לצד איומים ישירים על נמלים ונתיבי שיט. במקביל נמשכים קרבות קרקעיים ופגיעות באזרחים במחוז תעז, בעוד הקואליציה וצבא תימן פועלים להדוף את ההתקפות.",
   "fronts": [
    {
     "name": "חזית תימן-סעודיה",
     "status": "הסלמה בשיגור כטב\"מים וטילים לעבר ריאד ואיומים על נמלים בתגובה לתקיפות בסעודיה ובתימן"
    },
    {
     "name": "חזית פנים תימן (תעז ועדן)",
     "status": "לחימה עזה בתעז עם נפגעים אזרחיים ותקיפות חוזרות של כטב\"מים חות'יים נגד מטרות שלטוניות בעדן"
    },
    {
     "name": "חזית המרחב הימי (הים האדום ומצר באב אל-מנדב)",
     "status": "מתיחות מתמשכת הכוללת פשיטה ועלייה על ספינת צובר אזרחית מול חופי תימן"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12151718-01",
     "title": "עליה בלתי מורשית של חמושים על ספינת צובר מול חופי תימן",
     "summary": "ארבעה אנשים לא מורשים עלו על ספינת צובר מול חופי תימן, וצוות כלי השיט נאלץ להסתגר בחדר המוגן של הספינה.",
     "axis": "הים האדום ומפרץ עדן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T15:59:54+00:00",
     "last_update_at": "2026-12-15T15:59:54+00:00",
     "what_is_not_verified": "זהות העולים על כלי השיט, שם הספינה ושיוכה המדיני אינם מצוינים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/bulk-carrier-boarded-off-yemen-as-crew-shelters-in-citadel/",
       "published_at": "2026-12-15T15:59:54+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12151718-02",
     "title": "יירוט כטב\"מים וטילים ששוגרו על ידי החות'ים לעבר סעודיה ואיומים על נמל ג'דה",
     "summary": "הקואליציה בהובלת סעודיה יירטה לפחות שישה כטב\"מים ששוגרו על ידי החות'ים לעבר אזור ריאד והאזור המערבי, וכן יורט טיל מעל ריאד; החות'ים פרסמו אזהרת פינוי לנמל ג'דה בטענה שהוא מטרה לגיטימית לאחר תקיפת נמל ראס עיסא.",
     "axis": "תימן מול סעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T18:16:23+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T18:16:23+00:00",
     "last_update_at": "2026-12-15T15:13:54+00:00",
     "what_is_not_verified": "היקף הנזק המדויק, מידת הפגיעה של טילים נוספים לפי טענות ערוצים ברשתות, וזהות כלל המטרות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-coalition-intercepts-houthi-drones-tankers-hit-hormuz",
       "published_at": "2026-12-15T15:13:54+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-forces-intercept-six-drones-fired-houthis",
       "published_at": "2026-12-15T11:16:37+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/iran-us-tensions-simmer-qatari-tanker-hit-hormuz",
       "published_at": "2026-12-15T07:37:39+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50478",
       "published_at": "2026-12-15T00:56:13+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-arabia-expected-host-g20-summit-2030-sources-say",
       "published_at": "2026-12-15T00:00:17+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-target-riyadh-landmark-issue-warnings-jeddah-port",
       "published_at": "2026-12-14T18:16:23+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "ג'דה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      },
      {
       "name": "ראס עיסא, תימן",
       "lat": 15.1885,
       "lon": 42.6625
      }
     ]
    },
    {
     "id": "YEMEN-12151718-03",
     "title": "תקיפת כטב\"ם חות'י נגד בסיס משמר החופים בעדן",
     "summary": "החות'ים תקפו באמצעות כטב\"ם נפץ בסיס של משמר החופים במחוז א-תוואחי בעדן, מושב הממשלה הזמני; התקיפה לא גרמה לנפגעים, ימים לאחר תקיפה קודמת במקום שבה נהרגו ארבעה בני אדם.",
     "axis": "פנים תימן - עדן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T13:23:32+00:00",
     "last_update_at": "2026-12-15T15:13:54+00:00",
     "what_is_not_verified": "מידת הנזק החומרי שנגרם לבסיס משמר החופים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-coalition-intercepts-houthi-drones-tankers-hit-hormuz",
       "published_at": "2026-12-15T15:13:54+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-target-aden-coastguard-police-source",
       "published_at": "2026-12-15T13:23:32+00:00"
      }
     ],
     "places": [
      {
       "name": "עדן, תימן",
       "lat": 12.7896,
       "lon": 45.0285
      }
     ]
    },
    {
     "id": "YEMEN-12151718-04",
     "title": "הסלמה בלחימה ונפגעים אזרחיים מתקיפות במחוז תעז",
     "summary": "קרבות עזים מתנהלים במספר חזיתות במחוז תעז לצד תקיפות אוויריות נגד ריכוזי כוחות חות'יים; במקביל נפגעו שישה ילדים מפיצוץ כטב\"ם בעיר תעז, שישה אזרחים בני משפחה אחת נפצעו מירי רקטי באזור הכפרי, והועלתה האשמה בפגיעה בבית חולים.",
     "axis": "פנים תימן - תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T18:16:23+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T18:16:23+00:00",
     "last_update_at": "2026-12-15T15:46:34+00:00",
     "what_is_not_verified": "הטענה בדבר פגיעה מכוונת בבית חולים אינה מאומתת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157786",
       "published_at": "2026-12-15T15:46:34+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157777",
       "published_at": "2026-12-15T13:58:44+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/iran-us-tensions-simmer-qatari-tanker-hit-hormuz",
       "published_at": "2026-12-15T07:37:39+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-target-riyadh-landmark-issue-warnings-jeddah-port",
       "published_at": "2026-12-14T18:16:23+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    },
    {
     "id": "YEMEN-12151718-05",
     "title": "דיווח צבא תימן על מאות מבצעים וסיכול מאות פעילים חות'ים",
     "summary": "הכוחות המזוינים של ממשלת תימן דיווחו על ביצוע 695 פעולות נגד המיליציה החות'ית ונטרול 313 ממפקדיה ומפעיליה.",
     "axis": "פנים תימן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T16:58:51+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T16:58:51+00:00",
     "last_update_at": "2026-12-15T16:58:51+00:00",
     "what_is_not_verified": "הנתונים המדויקים על היקף הנפגעים והמבצעים נמסרו על ידי צד אחד בלבד ללא אימות עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_48804e33b5439439",
       "url": "https://www.sabanew.net/viewstory/157793",
       "published_at": "2026-12-15T16:58:51+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת גורמים בתעז בדבר פגיעת החות'ים בבית חולים",
    "טענות ברשתות החברתיות על פגיעות ישירות של טילים בליסטיים בריאד",
    "נתוני הנפגעים והמבצעים שפרסם צבא תימן על 313 פעילים חות'ים שנוטרלו",
    "זהות ארבעת העולים הבלתי מורשים על ספינת הצובר מול חופי תימן"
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
     "value": 3.3565,
     "unit": "ILS",
     "change_pct": 1.04,
     "source_id": "src_ecb",
     "as_of": "2026-12-15T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "תנועת החות'ים (אנצאר אללה)",
     "declared": [
      "הגדרת נמל ג'דה כמטרה לגיטימית בתגובה לתקיפה הסעודית בנמל ראס עיסא"
     ],
     "inferred": [
      "הפעלת לחץ ישיר על סעודיה דרך פגיעה בעורף ובנכסי אנרגיה ותחבורה כדי לאלץ אותה לעצור תקיפות בתימן",
      "ערעור המשילות של ממשלת תימן במושבה הזמני בעדן ושיבוש מאמציה הצבאיים בתעז"
     ],
     "forecast": [
      "המשך ניסיונות שיגור כטב\"מים וטילים לעומק סעודיה לצד פעולות הטרדה נגד כלי שיט במרחב הימי הסמוך"
     ]
    },
    {
     "actor": "סעודיה והקואליציה בהובלתה",
     "declared": [
      "הגנה על שטח הממלכה ויירוט איומי כטב\"מים וטילים בליסטיים",
      "שמירה על חופש השיט ונתיבי האנרגיה במצרי הורמוז ובאב אל-מנדב"
     ],
     "inferred": [
      "מניעת פגיעה ביציבות הכלכלית ובתוכניות הפיתוח הלאומיות נוכח האיומים החות'יים",
      "המשך תקיפות ממוקדות נגד נמלים ותשתיות צבאיות חות'יות בתימן להפחתת יכולות השיגור"
     ],
     "forecast": [
      "הגברת פעילות ההגנה האווירית סביב מטרות אסטרטגיות בממלכה והמשך תקיפות אוויריות מנע בתימן"
     ]
    },
    {
     "actor": "ממשלת תימן וכוחותיה המזוינים",
     "declared": [
      "ביצוע מבצעים צבאיים רחבי היקף לנטרול פעילי ומפקדי המיליציה החות'ית"
     ],
     "inferred": [
      "בלימת ההתקדמות החות'ית במחוז תעז והגנה על מוסדות השלטון ומתקני הביטחון בעדן"
     ],
     "forecast": [
      "המשך חילופי אש מקומיים בתעז וניסיונות לתגבר את האבטחה סביב מתקני משמר החופים והנמלים בדרום"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/bulk-carrier-boarded-off-yemen-as-crew-shelters-in-citadel/",
     "accessed_at": "2026-12-15T17:18:01+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-target-aden-coastguard-police-source",
     "accessed_at": "2026-12-15T17:18:01+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/houthis-target-riyadh-landmark-issue-warnings-jeddah-port",
     "accessed_at": "2026-12-15T17:18:01+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157793",
     "accessed_at": "2026-12-15T17:18:01+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50478",
     "accessed_at": "2026-12-15T17:18:01+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-15T00:41:43+00:00",
  "changes": {
   "YEMEN-12151718-01": {
    "kind": "new"
   },
   "YEMEN-12151718-02": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "אזהרת החות'ים לפינוי נמל ג'דה בתגובה לתקיפה בראס עיסא",
    "score": 1.0
   },
   "YEMEN-12151718-03": {
    "kind": "new"
   },
   "YEMEN-12151718-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "קרבות ותקיפות אוויריות מוגברות במחוז תעז",
    "score": 1.0
   },
   "YEMEN-12151718-05": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "מבצעים צבאיים נגד החות'ים ופגיעה בפעילים",
    "score": 0.65
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-15T1702__iran-202612151702.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-15T17:02:20+00:00",
   "window": {
    "from": "2026-12-14T17:02:20+00:00",
    "to": "2026-12-15T17:02:20+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612151702"
   },
   "summary": "העימות בין איראן לקואליציה בהובלת ארה\"ב וישראל מתמקד בנתיבי השיט במפרץ ובמצר הורמוז, שם מתבצעות תקיפות מוקשים ופגיעות במכליות נפט וגז במקביל למצור ימי אמריקאי. במישור המדיני-צבאי מתקיימת היערכות לפגישה בין נשיא ארה\"ב לראש ממשלת ישראל לתיאום קווים אדומים בנושא הגרעין האיראני, בעוד טהראן מגיבה באיומי תקיפה ודוחה כל מתווה כניעה. בזירות המשנה במפרץ ובעיראק גובר הלחץ האזורי לצמצום הפגיעה בסחר העולמי ולריסון המיליציות הפרו-איראניות.",
   "fronts": [
    {
     "name": "מצר הורמוז ומפרץ עומאן",
     "status": "לחימה פעילה ופגיעה במכליות נפט וגז באמצעות מיקוש ותקיפות ישירות תחת מצור ימי"
    },
    {
     "name": "איראן מול ארה\"ב וישראל",
     "status": "הסלמה רטורית, חילופי איומים ישירים ותיאום ישראלי-אמריקאי בנוגע למניעת גרעין"
    },
    {
     "name": "תשתיות האנרגיה במפרץ הפרסי",
     "status": "נזקים כבדים למתקנים בקטר ודרישה סעודית להשבת חופש השיט"
    },
    {
     "name": "עיראק ושלוחות איראן",
     "status": "מתיחות פנימית סביב אולטימטום ממשלתי לנסיגת מיליציה חמושה הפועלת בחסות איראן"
    }
   ],
   "events": [
    {
     "id": "IRAN-12151702-01",
     "title": "פגיעה במכליות נפט ממזרח למצר הורמוז",
     "summary": "משמרות המהפכה הודיעו כי שני כלי שיט נפגעו מפיצוצי מוקשים ימיים ועלו באש באזור שמצפון לח'סב וממזרח למצר הורמוז, תוך הדגשה כי ביטחון השיט אינו מובטח.",
     "axis": "מצר הורמוז והמפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T10:46:56+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T10:46:56+00:00",
     "last_update_at": "2026-12-15T14:18:44+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת למכליות וזהותן המלאה אינן מפורטות במקור.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_a69625e36e8c98b3",
       "url": "https://en.irna.ir/news/86350651/Mine-blasts-set-two-violating-tankers-ablaze-in-north-of-Khasab",
       "published_at": "2026-12-15T10:46:56+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_a69625e36e8c98b3",
       "url": "https://www.ynet.co.il/news/article/hjt11tagxl",
       "published_at": "2026-12-15T14:18:44+00:00"
      }
     ],
     "places": [
      {
       "name": "ח'סב, עומאן",
       "lat": 26.1841,
       "lon": 56.247
      },
      {
       "name": "מצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12151702-02",
     "title": "איומים איראניים לתקיפת כוחות מצור אמריקאיים ולפגיעה בישראל",
     "summary": "בכיר הביטחון האיראני מוחסן רזאאי איים להפיל את ממשלת ישראל אם תתקוף באיראן, והודיע על פקודות לתקוף ספינות כדי לפרוץ את המצור הימי האמריקאי.",
     "axis": "איראן - ארה\"ב וישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T23:22:24+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T23:22:24+00:00",
     "last_update_at": "2026-12-15T11:12:01+00:00",
     "what_is_not_verified": "היקף הפעולות שבוצעו בפועל לשבירת המצור אינו מפורט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135310",
       "published_at": "2026-12-15T11:12:01+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612147071",
       "published_at": "2026-12-14T23:22:24+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12151702-03",
     "title": "הצהרות נשיא ארה\"ב על המדיניות מול איראן והתיאום עם ישראל",
     "summary": "נשיא ארצות הברית דונלד טראמפ הודיע כי ידון בסוגיית איראן בפגישה קרובה עם ראש ממשלת ישראל גדי איזנקוט, והצהיר כי איזנקוט לא יאפשר לאיראן להשיג נשק גרעיני.",
     "axis": "ארה\"ב - ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T15:43:26+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T15:43:26+00:00",
     "last_update_at": "2026-12-15T16:30:18+00:00",
     "what_is_not_verified": "פרטי השיחות וההסכמות המדויקות טרם התבררו היות שהפגישה טרם התקיימה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/trump-says-eisenkot-equal-netanyahu-irans-nuclear-threat",
       "published_at": "2026-12-15T16:30:18+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/rkbcta0eme",
       "published_at": "2026-12-15T15:47:25+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135321",
       "published_at": "2026-12-15T15:43:26+00:00"
      }
     ],
     "places": [
      {
       "name": "מאר-א-לאגו, ארה\"ב",
       "lat": 26.677,
       "lon": -80.0379
      }
     ]
    },
    {
     "id": "IRAN-12151702-04",
     "title": "הערכת משך התיקון במתקני הגז של קטר לאחר פגיעה",
     "summary": "הערכות מצביעות על כך שתיקון שתי יחידות ייצור גז טבעי שנפגעו מתקיפות איראניות בראס לאפאן יימשך שלוש שנים.",
     "axis": "המפרץ והאנרגיה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T08:33:26+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T08:33:26+00:00",
     "last_update_at": "2026-12-15T08:33:26+00:00",
     "what_is_not_verified": "רמת הפגיעה המדויקת ואימות ההערכה על ידי גורמים רשמיים בקטר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135300",
       "published_at": "2026-12-15T08:33:26+00:00"
      }
     ],
     "places": [
      {
       "name": "ראס לאפאן, קטר",
       "lat": 25.8977,
       "lon": 51.5332
      }
     ]
    },
    {
     "id": "IRAN-12151702-05",
     "title": "דרישה סעודית להחזרת תנועת השיט הסדירה במצר הורמוז",
     "summary": "יורש העצר הסעודי מוחמד בן סלמאן דרש בפסגת ה-G20 להשיב את תנועת כלי השיט במצר הורמוז למצב ששרר לפני סוף פברואר ולהגן על נתיבי האנרגיה.",
     "axis": "מצר הורמוז והמפרץ",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T18:32:33+00:00",
     "last_update_at": "2026-12-14T18:32:33+00:00",
     "what_is_not_verified": "תגובת איראן לדרישה הסעודית הישירה לא פורטה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50470",
       "published_at": "2026-12-14T18:32:33+00:00"
      }
     ],
     "places": [
      {
       "name": "מצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12151702-06",
     "title": "הצבת אולטימטום לעזיבת המיליציה כתאאב חזבאללה מעיראק",
     "summary": "ראש ממשלת עיראק הציב מועד אחרון למיליציה הנתמכת בידי איראן לסגת ממעוזה בעיירה ג'ורף א-סח'ר מדרום לבגדאד.",
     "axis": "שלוחות איראן בעיראק",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T03:00:59+00:00",
     "last_update_at": "2026-12-15T03:00:59+00:00",
     "what_is_not_verified": "האם המיליציה החלה בנסיגה בפועל בעקבות האולטימטום.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612155729",
       "published_at": "2026-12-15T03:00:59+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'ורף א-סח'ר, עיראק",
       "lat": 32.8682,
       "lon": 44.2159
      }
     ]
    },
    {
     "id": "IRAN-12151702-07",
     "title": "האשמת ארה\"ב בחסימת סיוע הומניטרי ותרופות",
     "summary": "סגן שר החוץ של איראן טען כי הצהרות ארה\"ב בדבר משלוחי תרופות הן שקריות, וכי הסנקציות האמריקאיות אינן מכבדות את הפטורים עבור ציוד רפואי ומזון.",
     "axis": "איראן - ארה\"ב (סנקציות)",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T14:22:49+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T14:22:49+00:00",
     "last_update_at": "2026-12-15T14:22:49+00:00",
     "what_is_not_verified": "נתונים אובייקטיביים לגבי זרימת התרופות והסחורות בפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_8afb4b6ac172d43e",
       "url": "https://en.irna.ir/news/86350936/US-claim-of-sending-medicine-to-Iran-a-sheer-lie-Deputy-FM",
       "published_at": "2026-12-15T14:22:49+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    }
   ],
   "not_verified": [
    "טענת איראן בדבר שיבוש חלקים משמעותיים מהיכולת המבצעית של אויביה",
    "ההערכה כי תיקון מתקני הגז בראס לאפאן בקטר ייקח שלוש שנים בדיוק",
    "הדיווח לפיו ראש ממשלת עיראק יפעל צבאית נגד כתאאב חזבאללה אם לא תיסוג",
    "אמיתות הטענות האיראניות בדבר מניעה מוחלטת של תרופות וסיוע הומניטרי עקב הסנקציות"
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
     "value": 3.3565,
     "unit": "ILS",
     "change_pct": 1.04,
     "source_id": "src_ecb",
     "as_of": "2026-12-15T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "שבירת המצור הימי האמריקאי ופגיעה בכוחות האוכפים אותו",
      "מניעת השגת יעדי האויב וסירוב מוחלט לכניעה לוושינגטון",
      "כינון מנגנון ביטחון אזורי במפרץ הפרסי ללא התערבות כוחות זרים"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי עולמי באמצעות שיבוש תנועת האנרגיה במצר הורמוז",
      "הרתעת ישראל מתקיפה ישירה באמצעות איומים על יציבות הממשל בירושלים"
     ],
     "forecast": [
      "המשך פעולות חבלה ומיקוש נגד מכליות העוברות במצר הורמוז",
      "החרפת העימות הימי הישיר מול כוחות הצי האמריקאי במפרץ"
     ]
    },
    {
     "actor": "ארה\"ב",
     "declared": [
      "מניעת השגת נשק גרעיני בידי איראן",
      "סיום העימות הצבאי בעדיפות עליונה לצד הגנה על הפעולות הצבאיות שננקטו",
      "המשך אכיפת המצור הימי ומתן ערבויות ביטחון לשיט האזרחי"
     ],
     "inferred": [
      "תיאום מהלכים צבאיים ומדיניים מול ראש ממשלת ישראל החדש לשמירת קו תקיף",
      "הצרת צעדיה של איראן באמצעות שילוב של סנקציות כלכליות ונוכחות ימית לוחצת"
     ],
     "forecast": [
      "הגברת האבטחה והליווי הצבאי למכליות נפט וגז באזור מצר הורמוז",
      "המשך המגעים עם ישראל לקביעת קווים אדומים לפעולה מול מתקני הגרעין"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "מניעת הגעה של איראן ליכולת נשק גרעיני"
     ],
     "inferred": [
      "הגדרת קווים אדומים משותפים עם ממשל טראמפ לפעולה נגד טהראן",
      "צמצום יעדי המלחמה מול איראן תוך שמירה על עקרון הפגיעה בגרעין"
     ],
     "forecast": [
      "תיאום תקיפות אפשריות או מענה צבאי משותף עם צבא ארה\"ב במקרה של חציית קווים אדומים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/trump-says-eisenkot-equal-netanyahu-irans-nuclear-threat",
     "accessed_at": "2026-12-15T17:02:20+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612155729",
     "accessed_at": "2026-12-15T17:02:20+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86350936/US-claim-of-sending-medicine-to-Iran-a-sheer-lie-Deputy-FM",
     "accessed_at": "2026-12-15T17:02:20+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135300",
     "accessed_at": "2026-12-15T17:02:20+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50470",
     "accessed_at": "2026-12-15T17:02:20+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/rkbcta0eme",
     "accessed_at": "2026-12-15T17:02:20+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-15T03:40:25+00:00",
  "changes": {
   "IRAN-12151702-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעת מוקשים ימיים במכליות נפט במצר הורמוז",
    "score": 0.65
   },
   "IRAN-12151702-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הצהרות נשיא ארה\"ב בנושא הגרעין האיראני והחופש המבצעי של ישראל",
    "score": 1.0
   },
   "IRAN-12151702-03": {
    "kind": "possible",
    "prev": "הגבלות כניסה של איראן על אזרחים מאזרבייג'ן בטענת שיתוף פעולה עם ישראל",
    "score": 0.467
   },
   "IRAN-12151702-04": {
    "kind": "new"
   },
   "IRAN-12151702-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "קריאת סעודיה להשבת חופש השיט במצר הורמוז",
    "score": 1.0
   },
   "IRAN-12151702-06": {
    "kind": "new"
   },
   "IRAN-12151702-07": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-15T1711__ukraine-202612151711.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-15T17:11:53+00:00",
   "window": {
    "from": "2026-12-14T17:11:53+00:00",
    "to": "2026-12-15T17:11:53+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612151711"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה נמשכת לאורך חזיתות מזרח המדינה ודרומה, כאשר מתקפות אוויריות ופגיעות כטב\"מים פוגעות במרכזים עירוניים בזפוריז'יה ובחרקוב במקביל לבלימת מתקפות קרקעיות ממוכנות ליד צ'אסיב יאר. לצד פעולות הקרב, הצדדים הוציאו לפועל עסקת חילופי שבויים רחבת היקף של מאות לוחמים בתיווך בינלאומי. ברמה המדינית, מנהיגי אירופה וקייב דוחים את דרישות מוסקבה להתניית משא ומתן ומביעים התנגדות לעמדותיו של נשיא רוסיה.",
   "fronts": [
    {
     "name": "גזרת דונצק (צ'אסיב יאר)",
     "status": "מתקפה ממוכנת של הצבא הרוסי נבלמה על ידי כוחות אוקראיניים תוך השמדת רק\"ם"
    },
    {
     "name": "גזרת זפוריז'יה",
     "status": "תקיפות רוסיות על מתחמים אזרחיים ופינוי חובה באחד-עשר יישובים סמוכים לחזית"
    },
    {
     "name": "גזרת חרקוב",
     "status": "תקיפות באמצעות כלי טיס בלתי מאוישים על מטרות עירוניות"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12151711-01",
     "title": "ביצוע השלב הראשון של עסקת חילופי שבויים רחבה בין רוסיה לאוקראינה",
     "summary": "רוסיה ואוקראינה השלימו את השלב הראשון של עסקת שבויים נרחבת, שבמסגרתו הוחלפו כ-500 חיילים מכל צד דרך מעבר גבול בבלארוס, כאשר הצדדים נערכים לשלב המשך.",
     "axis": "דיפלומטיה ושבויים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T11:27:21+00:00",
     "last_update_at": "2026-12-15T17:00:08+00:00",
     "what_is_not_verified": "המספר הכולל המדויק של המיועדים לשחרור (חלק מהדיווחים נוקבים ב-500, אחרים ב-501 או ב-1,702 מכל צד).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2235581",
       "published_at": "2026-12-15T17:00:08+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h1g211a0exg",
       "published_at": "2026-12-15T16:48:14+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/15/russia-and-ukraine-each-free-500-pows-in-first-stage-of-what-could-become-war-s-largest-prisoner-swap",
       "published_at": "2026-12-15T16:36:09+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-society/4195563-ukraine-brings-home-500-more-defenders-in-first-stage-of-major-prisoner-exchange.html",
       "published_at": "2026-12-15T16:20:00+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2235541",
       "published_at": "2026-12-15T15:55:01+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cm4gn138dl9wo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-15T15:28:02+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2235515",
       "published_at": "2026-12-15T15:21:51+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/15/8067887/",
       "published_at": "2026-12-15T15:00:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50486",
       "published_at": "2026-12-15T14:17:42+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50481",
       "published_at": "2026-12-15T11:27:21+00:00"
      }
     ],
     "places": [
      {
       "name": "הומל, בלארוס",
       "lat": 52.4239,
       "lon": 31.0132
      }
     ]
    },
    {
     "id": "UKRAINE-12151711-02",
     "title": "תקיפה רוסית על מבנים ומבנה מגורים בזפוריז'יה",
     "summary": "תקיפות שיוחסו לכוחות הרוסיים פגעו במבנים באזור מרכז זפוריז'יה, ובכלל זה בבניין מגורים רב-קומות, וגרמו להרס, לפציעת שמונה אנשים ולמותו של אדם אחד.",
     "axis": "זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T15:38:00+00:00",
     "last_update_at": "2026-12-15T17:00:00+00:00",
     "what_is_not_verified": "זהות החימוש המדויק ששימש לפגיעה במבנים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4195573-russian-strike-damages-23-buildings-in-central-zaporizhzhia.html",
       "published_at": "2026-12-15T17:00:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4195544-russian-strike-on-zaporizhzhia-apartment-block-kills-one-and-injures-eight.html",
       "published_at": "2026-12-15T15:38:00+00:00"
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
     "id": "UKRAINE-12151711-03",
     "title": "תקיפת כטב\"ם רוסי בחרקוב",
     "summary": "פגיעת כטב\"ם במחוז קייבסקי בעיר חרקוב הביאה לפציעתם של שני אזרחים, ביניהם ילד.",
     "axis": "חרקוב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T16:39:00+00:00",
     "last_update_at": "2026-12-15T16:39:00+00:00",
     "what_is_not_verified": "פרטי הפציעות המלאים שסווגו כראשוניים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4195566-russian-forces-strike-kharkiv-with-drone-injuring-two.html",
       "published_at": "2026-12-15T16:39:00+00:00"
      }
     ],
     "places": [
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      }
     ]
    },
    {
     "id": "UKRAINE-12151711-04",
     "title": "הדיפת מתקפה ממוכנת רוסית ליד צ'אסיב יאר",
     "summary": "חטיבה ממוכנת של צבא אוקראינה דיווחה כי בלמה ניסיון פריצה ממוכן רוסי ליד צ'אסיב יאר במחוז דונצק, והשמידה שלושה כלי רכב משוריינים וטנק שנפגע.",
     "axis": "דונצק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T14:30:00+00:00",
     "last_update_at": "2026-12-15T14:30:00+00:00",
     "what_is_not_verified": "היקף הנפגעים בקרב החיילים הרוסים באירוע זה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_24_11",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/15/8067881/",
       "published_at": "2026-12-15T14:30:00+00:00"
      }
     ],
     "places": [
      {
       "name": "צ'אסיב יאר, אוקראינה",
       "lat": 48.5874,
       "lon": 37.8373
      }
     ]
    },
    {
     "id": "UKRAINE-12151711-05",
     "title": "הוראת פינוי חובה באחד-עשר יישובים במחוז זפוריז'יה",
     "summary": "הרשויות באוקראינה הכריזו על צו פינוי חובה לתושבים באחד-עשר יישובים סמוכים לקו החזית במחוז זפוריז'יה.",
     "axis": "זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T16:08:16+00:00",
     "last_update_at": "2026-12-15T16:08:16+00:00",
     "what_is_not_verified": "שמות כל היישובים המפונים ומספר התושבים הנותרים בהם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-orders-mandatory-evacuation-of-11-settlements-in-zaporizhzhia-oblast/",
       "published_at": "2026-12-15T16:08:16+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז זפוריז'יה, אוקראינה",
       "lat": 46.4609,
       "lon": 34.8643
      }
     ]
    },
    {
     "id": "UKRAINE-12151711-06",
     "title": "התעמתות מנהיגי המערב מול נשיא רוסיה בפסגת ה-G20",
     "summary": "במהלך פסגת ה-G20 במיאמי, נשיא רוסיה דחה את הטענה לפלישה והציב תנאים לסיום הלחימה ובהם אישור לגיטימיות שלטונית בקייב; מנהיגים אירופיים ושר החוץ האוקראיני גינו את דבריו בחריפות.",
     "axis": "דיפלומטיה בין-לאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T19:51:47+00:00",
     "last_update_at": "2026-12-15T17:09:19+00:00",
     "what_is_not_verified": "האם פוטין שמע בפועל את נאומי המנהיגים לאחר שסיים את נאומו בשיחת הווידאו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/politics/live/2026/dec/15/uk-andy-burnham-g20-russia-ai-trump-casey-defence-latest-news-updates",
       "published_at": "2026-12-15T17:09:19+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/15/8067883/",
       "published_at": "2026-12-15T14:50:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/14/european-leaders-at-g20-summit-confront-vladimir-putin-over-ukraine",
       "published_at": "2026-12-15T14:38:45+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/15/putin-tells-g20-leaders-russia-didn-t-invade-ukraine-then-disconnects-as-european-leaders-take-aim-at-him-kremlin-insists-he-kept-listening",
       "published_at": "2026-12-15T12:19:44+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50472",
       "published_at": "2026-12-14T19:51:47+00:00"
      }
     ],
     "places": [
      {
       "name": "מיאמי, ארצות הברית",
       "lat": 25.7742,
       "lon": -80.1936
      }
     ]
    },
    {
     "id": "UKRAINE-12151711-07",
     "title": "מחלוקת פוליטית בבריטניה סביב הגדרת יעדי העימות מול רוסיה",
     "summary": "ראש ממשלת בריטניה עמד בפני ביקורת מבית, בין היתר מצד בוריס ג'ונסון, לאחר שטען כי לונדון אינה חותרת לתבוסה אסטרטגית של רוסיה, בעוד הצבא הבריטי הדגיש כי מטרתו למנוע ניצחון רוסי.",
     "axis": "מדיניות המערב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T08:47:04+00:00",
     "last_update_at": "2026-12-15T17:00:53+00:00",
     "what_is_not_verified": "האם התרחש שינוי מדיניות מעשי כלשהו בפעילות הבריטית מעבר להצהרות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/c6wy4rxn0141o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-15T17:00:53+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2235517",
       "published_at": "2026-12-15T15:23:15+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/politics/2026/dec/15/burnham-strategic-defeat-russia-row-boris-johnson-mi6-nato",
       "published_at": "2026-12-15T14:31:26+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/15/former-uk-prime-minister-boris-johnson-criticizes-prime-minister-andy-burnham-for-saying-britain-isn-t-seeking-russia-s-strategic-defeat",
       "published_at": "2026-12-15T08:47:04+00:00"
      }
     ],
     "places": [
      {
       "name": "לונדון, בריטניה",
       "lat": 51.5074,
       "lon": -0.1278
      }
     ]
    },
    {
     "id": "UKRAINE-12151711-08",
     "title": "אישור רוסי להפסקות אש סביב חגי דצמבר וינואר",
     "summary": "רוסיה הודיעה על כוונתה לקיים הפוגות אש בלחימה באוקראינה סביב חג המולד והשנה החדשה, המסתכמות בשישה ימים.",
     "axis": "מהלכי לחימה והפוגות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T16:23:19+00:00",
     "last_update_at": "2026-12-14T17:11:53+00:00",
     "what_is_not_verified": "האם הפסקת האש תיושם הלכה למעשה בשטח על ידי שני הצדדים.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/ckq6e3jy6gv5o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-14T16:23:19+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספרם הכולל והמדויק של השבויים שיוחלפו בכל שלבי העסקה",
    "מידת ההקשבה של ולדימיר פוטין לנאומי מנהיגי המערב ב-G20 לאחר סיום דבריו",
    "רשימת אחד-עשר היישובים המדויקת לפינוי חובה במחוז זפוריז'יה",
    "קיומה ופרטיה של קבוצה חשאית בהובלת בריטניה לתיאום סיוע צבאי"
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
     "value": 1.0733,
     "unit": "USD",
     "change_pct": -0.2,
     "source_id": "src_ecb",
     "as_of": "2026-12-15T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "הגנה על זכות ההגדרה העצמית של תושבים ולא פלישה צבאית",
      "דרישה מאוקראינה לאשרר את הלגיטימיות השלטונית והחוקתית שלה כתנאי להסכם שלום",
      "השבת אנשי צבא רוסים משבי אוקראינה"
     ],
     "inferred": [
      "משיכת זמן בזירה הדיפלומטית לשם שיפור עמדות בשטח",
      "בחינת עמידות ברית נאט\"ו וערעור התמיכה המערבית באוקראינה באמצעים היברידיים"
     ],
     "forecast": [
      "המשך לחץ צבאי במוקדי החזית בדונצק ובזפוריז'יה תוך ניצול הכרזות על הפוגות קצרות לחגים"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "שחרור כלל אנשי הצבא האוקראינים המוחזקים בשבי הרוסי",
      "דחיית דרישות מוסקבה והגדרתן כמניפולציה של הנהגה תוקפנית",
      "התקדמות ברפורמות הנדרשות לצורך קבלה לאיחוד האירופי"
     ],
     "inferred": [
      "שמירה על קווי ההגנה הקרקעיים במזרח ומניעת הבקעה של כוחות ממוכנים",
      "הגברת הלחץ הבינלאומי להמשך אספקת חימוש ותמיכה צבאית ישירה"
     ],
     "forecast": [
      "השלמת פעימות חילופי השבויים הנוספות בימים הקרובים לצד פינוי אזרחים מאזורי סיכון מוגברים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/ckq6e3jy6gv5o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-15T17:11:53+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/politics/2026/dec/15/burnham-strategic-defeat-russia-row-boris-johnson-mi6-nato",
     "accessed_at": "2026-12-15T17:11:53+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/ukraine-orders-mandatory-evacuation-of-11-settlements-in-zaporizhzhia-oblast/",
     "accessed_at": "2026-12-15T17:11:53+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/15/former-uk-prime-minister-boris-johnson-criticizes-prime-minister-andy-burnham-for-saying-britain-isn-t-seeking-russia-s-strategic-defeat",
     "accessed_at": "2026-12-15T17:11:53+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/15/8067883/",
     "accessed_at": "2026-12-15T17:11:53+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2235517",
     "accessed_at": "2026-12-15T17:11:53+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50472",
     "accessed_at": "2026-12-15T17:11:53+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4195566-russian-forces-strike-kharkiv-with-drone-injuring-two.html",
     "accessed_at": "2026-12-15T17:11:53+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/h1g211a0exg",
     "accessed_at": "2026-12-15T17:11:53+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-15T00:40:35+00:00",
  "changes": {
   "UKRAINE-12151711-01": {
    "kind": "new"
   },
   "UKRAINE-12151711-02": {
    "kind": "new"
   },
   "UKRAINE-12151711-03": {
    "kind": "new"
   },
   "UKRAINE-12151711-04": {
    "kind": "new"
   },
   "UKRAINE-12151711-05": {
    "kind": "possible",
    "prev": "שביית חיילים רוסים סמוך לזפוריז'יה והזמת תעמולה",
    "score": 0.633
   },
   "UKRAINE-12151711-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פסגת מנהיגי ה-G20 במיאמי: דיונים ועימות מול פוטין",
    "score": 1.0
   },
   "UKRAINE-12151711-07": {
    "kind": "new"
   },
   "UKRAINE-12151711-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "הכרזה על הפסקות אש זמניות לתקופת החגים",
    "score": 1.0
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-15T1720__north-202612151720.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-15T17:20:05+00:00",
   "window": {
    "from": "2026-12-14T17:20:05+00:00",
    "to": "2026-12-15T17:20:05+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612151720"
   },
   "summary": "הגזרה מתאפיינת בעימות מתמשך בין ישראל לחיזבאללה לצד חיכוך פנימי מחריף בלבנון בין ממשלת סלאם לארגון סביב סוגיית פירוק הנשק והמשפט בגין הברחת חומרי הנפץ. צהל פועל צבאית בבקעת הלבנון ובדרום המדינה לסיכול התעצמות חיזבאללה, בעוד המערכת הפוליטית והביטחונית בלבנון מתמודדת עם הפגנות המוניות ושינויים צפויים במנדט כוחות האום. במקביל נרשמת היערכות ישראלית רחבה להגנה ולתמרון, וארצות הברית מקדמת עסקת מטוסי קרב מול טורקיה במקביל ליוזמות לייצוב המשטר והתשתיות בסוריה.",
   "fronts": [
    {
     "name": "דרום לבנון והבקאע מול ישראל",
     "status": "חילופי אש ותקיפות ממוקדות של צהל נגד יעדי חיזבאללה, לצד היערכות צבאית קרקעית"
    },
    {
     "name": "ביירות והזירה הפנים לבנונית",
     "status": "משבר פוליטי חריף, מחאות רחוב של חיזבאללה וחסימת מוסדות שלטון על רקע דרישות לפירוק מנשק"
    },
    {
     "name": "צפון ומזרח סוריה",
     "status": "שילוב מוסדות אזרחיים ובתי כלא מול הכוחות הדמוקרטיים, לצד שיקום תשתיות תקשורת"
    },
    {
     "name": "ציר ארצות הברית - טורקיה",
     "status": "התקרבות ביטחונית וקידום עסקאות מטוסי קרב נוכח ויתור על מערכות נשק רוסיות"
    }
   ],
   "events": [
    {
     "id": "NORTH-12151720-01",
     "title": "תקיפת צהל נגד מתקני אמצעי לחימה של חיזבאללה בבקעת הלבנון",
     "summary": "חיל האוויר הישראלי תקף אתרים תת קרקעיים ששימשו לאחסון וייצור אמצעי לחימה של חיזבאללה באזור הבקאע, סמוך לשמסטאר, כדי לסכל את שיקום יכולותיו.",
     "axis": "ישראל - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T20:51:42+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T20:51:42+00:00",
     "last_update_at": "2026-12-15T15:40:54+00:00",
     "what_is_not_verified": "היקף הנזק והנפגעים המדויק באתרים אינם מאומתים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25839",
       "published_at": "2026-12-14T21:32:51+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/163352/",
       "published_at": "2026-12-15T15:40:54+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95349",
       "published_at": "2026-12-14T20:51:42+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12151720-02",
     "title": "התרסקות כטבם ישראלי ותקיפות אוויריות בדרום לבנון",
     "summary": "כלי טיס בלתי מאויש של צהל נפל ללא פיצוץ על בית בשוקין, ובמקביל מטוסי קרב תקפו פעמיים בעיירה כפר תבנית.",
     "axis": "ישראל - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T14:49:43+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T14:49:43+00:00",
     "last_update_at": "2026-12-15T14:49:43+00:00",
     "what_is_not_verified": "סיבת נפילת הכטבם אינה מצוינת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-drone-crashes-into-house-in-southern-lebanon-as-airstrikes-hit-nearby-town/4160041",
       "published_at": "2026-12-15T14:49:43+00:00"
      }
     ],
     "places": [
      {
       "name": "שוקין, לבנון",
       "lat": 33.353,
       "lon": 35.4622
      },
      {
       "name": "כפר תבנית, לבנון",
       "lat": 33.3519,
       "lon": 35.5186
      }
     ]
    },
    {
     "id": "NORTH-12151720-03",
     "title": "הפגנות וחסימות צירים של תומכי חיזבאללה בביירות בעקבות פרשת חומרי הנפץ",
     "summary": "פעילי חיזבאללה קיימו הפגנות מול היכל הצדק, חסמו את הכניסה לבנק המרכזי וצירים ראשיים במחאה על העברת תיק תפיסת חומרי הנפץ בדהר אל בידר למועצה המשפטית.",
     "axis": "לבנון - פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T11:54:28+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T11:54:28+00:00",
     "last_update_at": "2026-12-15T16:54:01+00:00",
     "what_is_not_verified": "מספר הנפגעים הכולל בעימותים בין מפגינים לחיילים אינו נקוב",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/opinion/how-lebanon-can-confront-hezbollah-without-breaking-state",
       "published_at": "2026-12-15T16:54:01+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/163382/",
       "published_at": "2026-12-15T16:04:45+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/15/hezbollah-protesters-stage-sit-in-at-beirut-courthouse?traffic_source=rss",
       "published_at": "2026-12-15T13:56:43+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135311",
       "published_at": "2026-12-15T11:54:28+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "דהר אל בידר, לבנון",
       "lat": 33.8103,
       "lon": 35.7619
      }
     ]
    },
    {
     "id": "NORTH-12151720-04",
     "title": "הצהרת נשיא ארצות הברית על אספקת מטוסי קרב לטורקיה",
     "summary": "הנשיא דונלד טראמפ הודיע בפסגת ה ג 20 לנשיא טורקיה ארדואן כי מדינתו זכאית לקבל במהירות מטוסי קרב מתקדמים מארצות הברית לאחר פתרון סוגיית ההגנה האווירית.",
     "axis": "ארצות הברית - טורקיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T12:49:01+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T12:49:01+00:00",
     "last_update_at": "2026-12-15T15:47:25+00:00",
     "what_is_not_verified": "לוח הזמנים המדויק למסירת המטוסים אינו נקוב בפירוט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/rkbcta0eme",
       "published_at": "2026-12-15T15:47:25+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/trump-says-turkey-qualifies-f-35-jets-after-s-400-pledge",
       "published_at": "2026-12-15T15:46:27+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/21991098",
       "published_at": "2026-12-15T15:41:30+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/world-news/972731/trump-says-turkey-will-receive-f-35-warplanes-quickly/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972731",
       "published_at": "2026-12-15T12:49:01+00:00"
      }
     ],
     "places": [
      {
       "name": "דוראל, פלורידה, ארצות הברית",
       "lat": 25.8195,
       "lon": -80.3553
      }
     ]
    },
    {
     "id": "NORTH-12151720-05",
     "title": "הענקת רישיון אינטרנט לווייני בסוריה לחברת ספייס אקס",
     "summary": "הרשות להסדרת התקשורת בסוריה העניקה רישיון רשמי לחברת ספייס אקס להפעלת שירותי אינטרנט לווייני סטארלינק ברחבי המדינה לשיקום התשתיות.",
     "axis": "סוריה - פנים ובינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T10:10:56+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T10:10:56+00:00",
     "last_update_at": "2026-12-15T15:57:43+00:00",
     "what_is_not_verified": "מועד התחלת אספקת השירות בפועל לאזרחים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syria-grants-spacex-license-to-provide-starlink-satellite-internet/4160196",
       "published_at": "2026-12-15T15:57:43+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/syria-clears-starlink-nationwide-service-spacex-expands-mideast",
       "published_at": "2026-12-15T15:35:34+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50484",
       "published_at": "2026-12-15T12:32:23+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/middleeastnews/972703/syria-grants-musks-spacex-licence-to-provide-starlink-internet-service/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972703",
       "published_at": "2026-12-15T10:10:56+00:00"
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
     "id": "NORTH-12151720-06",
     "title": "מעצר חוליית פעילי דאעש בלבנון",
     "summary": "כוחות הביטחון בלבנון עצרו שמונה חשודים בהשתייכות לארגון דאעש שתכננו לבצע פיגועים במדינה ומימנו רכישת נשק באמצעות פריצות לבתים.",
     "axis": "לבנון - פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T10:49:27+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T10:49:27+00:00",
     "last_update_at": "2026-12-15T14:36:39+00:00",
     "what_is_not_verified": "זהות העצורים המדויקת ומיקום מעצרם המפורט בלבנון",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/lebanon-arrests-8-suspected-isis-members-over-planned-attacks-what-know",
       "published_at": "2026-12-15T14:36:39+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/world/lebanon-arrests-8-suspects-linked-to-isis/4159716",
       "published_at": "2026-12-15T10:49:27+00:00"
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
     "id": "NORTH-12151720-07",
     "title": "שחרור אסירים מבית הסוהר המרכזי בחסכה בסוריה",
     "summary": "הרשויות בסוריה שחררו ארבעים עצורים מבית הסוהר המרכזי בעיר אל חסכה לאחר בחינה משפטית של תיקיהם בעקבות הסכם העברת בתי הכלא מאחריות הכוחות הסוריים הדמוקרטיים.",
     "axis": "סוריה - פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T16:24:09+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T16:24:09+00:00",
     "last_update_at": "2026-12-15T16:24:09+00:00",
     "what_is_not_verified": "זהותם של יתר העצורים שתיקיהם נבדקים טרם הוכרעה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/40-detainees-released-from-al-hasakah-central-prison/",
       "published_at": "2026-12-15T16:24:09+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות על כוונת ממשל ארצות הברית לחייב את צבא לבנון בתיאום צבאי ישיר עם ישראל ביוזמת הריבונות",
    "טענת חיזבאללה כי כל חומרי הנפץ שנתפסו בדהר אל בידר יועדו אך ורק ללחימה בישראל ולא להתנקשויות פנים לבנוניות",
    "דיווחים על פריסת מפקדים או כוחות צבא סוריים בסעודיה או בתימן"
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
     "value": 3.3565,
     "unit": "ILS",
     "change_pct": 1.04,
     "source_id": "src_ecb",
     "as_of": "2026-12-15T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "מניעת שיקום יכולות הייצור והאחסון של אמצעי לחימה אסטרטגיים בידי חיזבאללה",
      "הגנה על יישובי הצפון ומניעת חדירות או מתקפות פתע בגבול"
     ],
     "inferred": [
      "שימור חופש הפעולה המבצעי בלבנון לקראת עזיבת כוחות יוניפיל",
      "בלימת התעצמות אזורית של שחקנים מתחרים תוך שמירה על עליונות צבאית איכותית"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות בבקעת הלבנון ובדרום לבנון נגד ניסיונות התחמשות",
      "הגברת החיכוך הצבאי באם חיזבאללה ינסה להגיב על פעולות צהל בעומק לבנון"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "המשך המאבק נגד הנוכחות הישראלית והתקיפות בלבנון",
      "דחיית החלטת ממשלת לבנון להעביר את פרשת חומרי הנפץ למועצה המשפטית והתנגדות לפגיעה בנשק הארגון"
     ],
     "inferred": [
      "הפעלת לחץ רחוב והשבתת מוסדות כדי לערער את סמכות ממשלת לבנון",
      "שיקום מערכי ההתחמשות והייצור התת קרקעיים שנפגעו בעימותים"
     ],
     "forecast": [
      "החרפת מחאות הרחוב והמשך שיתוק מרכזי שלטון בביירות",
      "שימור רטוריקה תקיפה נגד ישראל תוך ניסיון להימנע מגלישה למלחמה כוללת"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "יישום הסכם טאיף כולל ריכוז הנשק בידי המדינה והחלת הריבונות בכל שטחיה",
      "מניעת עימות אלים בין כוחות הביטחון למפגינים והגנה על אזרחים"
     ],
     "inferred": [
      "החלשת האחיזה הצבאית והפוליטית העצמאית של חיזבאללה באמצעות הליכים משפטיים ובינלאומיים",
      "השגת סיוע בין לאומי לשיקום הדרום ותשתיות המדינה"
     ],
     "forecast": [
      "המשך מאבק סמכויות והליכים משפטיים מול חיזבאללה תוך סיכון ליציבות הפנימית",
      "תמרון דיפלומטי זהיר סביב עתיד כוחות האום וסוגיית הגבולות"
     ]
    },
    {
     "actor": "טורקיה",
     "declared": [
      "הצטיידות במטוסי קרב מתקדמים מארצות הברית והשתתפות בנתיבי סחר ותחבורה אזוריים"
     ],
     "inferred": [
      "חיזוק מעמדה כמעצמה צבאית ואזורית במזרח התיכון תוך הידוק שיתוף הפעולה עם וושינגטון",
      "הרחבת ההשפעה המדינית והכלכלית במרחב הסורי והאזורי"
     ],
     "forecast": [
      "השלמת הליכי קבלת מטוסי הקרב מארצות הברית לאחר יישור קו בנושאי ההגנה האווירית",
      "העמקת המעורבות הדיפלומטית בסוריה ובמערכת האזורית"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/15/hezbollah-protesters-stage-sit-in-at-beirut-courthouse?traffic_source=rss",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/163382/",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/lebanon-arrests-8-suspected-isis-members-over-planned-attacks-what-know",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/world/lebanon-arrests-8-suspects-linked-to-isis/4159716",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/40-detainees-released-from-al-hasakah-central-prison/",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/usa/article/21991098",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/middleeastnews/972703/syria-grants-musks-spacex-licence-to-provide-starlink-internet-service/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972703",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/opinion/how-lebanon-can-confront-hezbollah-without-breaking-state",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135311",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50484",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25839",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95349",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/rkbcta0eme",
     "accessed_at": "2026-12-15T17:20:05+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-15T00:43:01+00:00",
  "changes": {
   "NORTH-12151720-01": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "תקיפות אוויריות ישראליות נגד יעדי חיזבאללה בבקעת הלבנון",
    "score": 1.0
   },
   "NORTH-12151720-02": {
    "kind": "new"
   },
   "NORTH-12151720-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנות וחסימות צירים בביירות במחאה על צעדי הממשלה נגד חיזבאללה",
    "score": 1.0
   },
   "NORTH-12151720-04": {
    "kind": "new"
   },
   "NORTH-12151720-05": {
    "kind": "possible",
    "prev": "יוזמה אמריקאית לבחינת חידוש שיחות ביטחון בין ישראל לסוריה",
    "score": 0.633
   },
   "NORTH-12151720-06": {
    "kind": "new"
   },
   "NORTH-12151720-07": {
    "kind": "new"
   }
  }
 }
};
