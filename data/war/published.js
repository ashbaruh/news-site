/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-23T0043__yemen-202612230043.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-23T00:43:13+00:00",
   "window": {
    "from": "2026-12-22T00:43:13+00:00",
    "to": "2026-12-23T00:43:13+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612230043"
   },
   "summary": "הלחימה בתימן ובחזית מול סעודיה מתאפיינת בהסלמה משמעותית וחילופי תקיפות כמעט יומיות, לאחר קריסת הפפיונים הקודמים והשתלטות החות'ים על אזורים אסטרטגיים. סעודיה פועלת לשדרג את יכולות ההגנה האווירית שלה בעזרת ארה\"ב, בעוד ארגונים בינלאומיים מתריעים מפני משבר הומניטרי חמור ועקירת מאות אלפים.",
   "fronts": [
    {
     "name": "חזית תימן הפנימית",
     "status": "פעילה ומתאפיינת בלחימה קרקעית, תקיפות אוויריות ומשבר הומניטרי קשה"
    },
    {
     "name": "החזית מול סעודיה",
     "status": "פעילה עם שיגורי טילים וכטב\"מים מצד החות'ים ותקיפות תגובה"
    },
    {
     "name": "מרחב הים האדום ובאב אל-מנדב",
     "status": "אזור חיכוך אסטרטגי לאחר התקדמות החות'ים בספטמבר"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12230043-01",
     "title": "תקיפה במחנה עקורים בסנעא והאשמות הדדיות",
     "summary": "התקפה במחנה עקורים בסנעא הביאה לנפגעים, כאשר החות'ים מאשימים את סעודיה והממשלה מטילה את האחריות על טיל בליסטי חות'י.",
     "axis": "תימן והחות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T15:37:51+00:00",
     "last_update_at": "2026-12-22T17:11:51+00:00",
     "what_is_not_verified": "הזהות המדויקת של האחראי לתקיפה על המחנה אינה מאומתת נוכח גרסאות סותרות של הצדדים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/crz99pyd2xn3o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-22T17:11:51+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/attack-sanaa-kills-17-houthis-and-saudi-backed-yemeni-government-trade-blame",
       "published_at": "2026-12-22T15:46:30+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israels-eisenkot-meets-trump-first-talks",
       "published_at": "2026-12-22T15:37:51+00:00"
      }
     ],
     "places": [
      {
       "name": "סנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    },
    {
     "id": "YEMEN-12230043-02",
     "title": "יירוט כטב\"ם וטיל שייט לעבר מערב סעודיה",
     "summary": "כוחות הקאפלה (הקואליציה) יירטו והשמידו כטב\"ם וטיל שייט שנורו מצד מיליציית החות'ים לעבר מערב סעודיה.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T23:36:32+00:00",
     "last_update_at": "2026-12-22T23:36:32+00:00",
     "what_is_not_verified": "לא צוינו פרטים מלאים על נזק מעבר להשמדת הכלים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_f1009439c8dbce15",
       "url": "https://www.sabanew.net/viewstory/158237",
       "published_at": "2026-12-22T23:36:32+00:00"
      }
     ],
     "places": [
      {
       "name": "מערב סעודיה",
       "lat": 6.9117,
       "lon": 79.8688
      }
     ]
    },
    {
     "id": "YEMEN-12230043-03",
     "title": "פגיעה באזרחים במחוז תעז",
     "summary": "דווח על תקיפות ומעשי פגיעה באזרחים ובאישה שניסתה לאסוף גופות בבתי קברות/כפרים במחוז תעז.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T16:34:51+00:00",
     "last_update_at": "2026-12-22T17:03:38+00:00",
     "what_is_not_verified": "פרטי הנפגעים המדויקים והזהות של כלל המעורבים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/uk-condemns-houthi-attacks-taiz-governorate",
       "published_at": "2026-12-22T17:03:38+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158224",
       "published_at": "2026-12-22T16:34:51+00:00"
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
     "id": "YEMEN-12230043-04",
     "title": "אישור עסקת נשק אמריקאית לסעודיה",
     "summary": "מחלקת המדינה האמריקאית הודיעה על אישור מכירת מערכת התרעה מפני טילים בליסטיים ומערכות תקשורת סעודיות בשווי 12 מיליארד דולר.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T08:29:09+00:00",
     "last_update_at": "2026-12-22T20:04:36+00:00",
     "what_is_not_verified": "מועד אספקה מדויק טרם נקבע סופית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_fd88c40d7a846066",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-arabia-purchase-ballistic-missile-early-warning-system-amid-houthi",
       "published_at": "2026-12-22T20:04:36+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_c0fdfaf2f4300e2f",
       "url": "https://www.newarab.com/news/us-approves-12bn-saudi-missile-warning-system-sale",
       "published_at": "2026-12-22T08:29:09+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    }
   ],
   "not_verified": [
    "מספר הנפגעים המדויק במחנה העקורים בסנעא שנוי במחלוקת בין הצדדים",
    "היקף הנזק המלא מן היירוטים במערב סעודיה"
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
     "value": 3.3508,
     "unit": "ILS",
     "change_pct": 0.78,
     "source_id": "src_ecb",
     "as_of": "2026-12-22T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "תגובה על תקיפות נגד מחנות עקורים ואוכלוסייה",
      "המשך פעולות מול סעודיה"
     ],
     "inferred": [
      "ביסוס שליטה בנתיבי הסחר הימיים באזור באב אל-מנדב",
      "הרחבת הלחץ הצבאי על הממשלה המוכרת ועל סעודיה"
     ],
     "forecast": [
      "המשך שיגורים לעבר יעדים בסעודיה",
      "ניסיונות נוספים לאתגר את חופש השיט באזור"
     ]
    },
    {
     "actor": "סעודיה והקואליציה",
     "declared": [
      "הגנה על שטחי הממלכה ותשתיותיה",
      "בלימת התקפות החות'ים"
     ],
     "inferred": [
      "התעצמות והיערכות מחדש באמצעות רכש הגנתי מתקדם מארה\"ב",
      "שמירת יכולת תגובה אווירית בתימן"
     ],
     "forecast": [
      "הטמעת מערכות ההתרעה החדשות",
      "המשך התקיפות האוויריות נגד מעוזי החות'ים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/attack-sanaa-kills-17-houthis-and-saudi-backed-yemeni-government-trade-blame",
     "accessed_at": "2026-12-23T00:43:13+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/crz99pyd2xn3o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-23T00:43:13+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-arabia-purchase-ballistic-missile-early-warning-system-amid-houthi",
     "accessed_at": "2026-12-23T00:43:13+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/us-approves-12bn-saudi-missile-warning-system-sale",
     "accessed_at": "2026-12-23T00:43:13+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158224",
     "accessed_at": "2026-12-23T00:43:13+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-22T09:45:43+00:00",
  "changes": {
   "YEMEN-12230043-01": {
    "kind": "new"
   },
   "YEMEN-12230043-02": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "יירוט טילים וכטב\"מים שהושקו לעבר סעודיה",
    "score": 0.65
   },
   "YEMEN-12230043-03": {
    "kind": "possible",
    "prev": "תקיפות והסלמה סביב העיר תעז",
    "score": 0.633
   },
   "YEMEN-12230043-04": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-23T1731__iran-202612231731.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-23T17:31:21+00:00",
   "window": {
    "from": "2026-12-22T17:31:21+00:00",
    "to": "2026-12-23T17:31:21+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "iran-202612231731"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל מתאפיין בלחץ כלכלי ומצור ימי אמריקני שפגעו קשות ביצוא הנפט האיראני, לצד חיכוך ביטחוני גובר הכולל פגיעות במכליות במצר הורמוז ותקיפות נגד מפקדים איראנים בעיראק. בפגישת פסגה ראשונה בין נשיא ארצות הברית לראש ממשלת ישראל החדש הובהר כי אין כרגע כוונה אמריקנית לפעולה צבאית מיידית באיראן, אך נמסרו אזהרות חמורות מפני שימוש בנשק לא קונבנציונלי. במקביל, טהרן מפגינה עמדה תקיפה, מאיימת בנקמה על פגיעה באנשיה ומנסה לשמר את כושר ההרתעה שלה במרחב הימי והאזורי.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ",
     "status": "הסלמה ימית ושיבוש שיט בעקבות פגיעות מוקשים ותקיפות של מכליות נפט וגז"
    },
    {
     "name": "הזירה האווירית והפנימית באיראן",
     "status": "מתיחות סביב איומי תקיפה צבאית, דיווחים על חיסולי מדענים ואיומי תגובה מצד טהרן"
    },
    {
     "name": "עיראק",
     "status": "חיכוך צבאי פעיל הכולל תקיפות כטב\"מים אמריקניות נגד מפקדי משמרות המהפכה ומיליציות מקומיות"
    },
    {
     "name": "המערכה המדינית והכלכלית של ארה\"ב וישראל",
     "status": "תיאום אסטרטגי בין וושינגטון לירושלים בדגש על מניעת גרעין, לצד מצור ימי וסנקציות חריפות"
    }
   ],
   "events": [
    {
     "id": "IRAN-12231731-01",
     "title": "פגישת פסגה בין דונלד טראמפ לגדי איזנקוט במאר א-לאגו",
     "summary": "נשיא ארצות הברית נועד בפלורידה עם ראש ממשלת ישראל. בסיום הפגישה הצהיר טראמפ כי אין תוכנית מיידית לפעולה צבאית נוספת נגד איראן, בעוד איזנקוט הזהיר כי איראן תשלם מחיר כבד על כל תקיפה בנשק שאינו קונבנציונלי.",
     "axis": "ישראל - ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:39:40+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T00:39:40+00:00",
     "last_update_at": "2026-12-23T15:29:02+00:00",
     "what_is_not_verified": "פרטי ההבנות שהושגו בשיחות הסגורות בין המנהיגים לגבי איראן וזירות נוספות אינם מפורטים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_fdd",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.fdd.org/in_the_news/trump-and-eisenkot-meet-in-florida-focus-on-iran/",
       "published_at": "2026-12-23T15:29:02+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cj3vvk1e9wd4o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-23T15:26:37+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/trump-eisenkot-trade-israel-give-ground-syria-win-opening-new-gaza-op",
       "published_at": "2026-12-23T13:55:48+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/videos/crjee3qwk3kyo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-23T13:44:37+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135781",
       "published_at": "2026-12-23T13:09:27+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/us-president-no-immediate-plan-for-more-stikres-on-iran",
       "published_at": "2026-12-23T12:11:20+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/22/donald-trump-israel-gadi-eisenkot-mar-a-lago",
       "published_at": "2026-12-23T00:57:38+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261223-trump-says-no-immediate-plan-for-new-strikes-on-iran-after-meeting-eisenkot",
       "published_at": "2026-12-23T00:39:40+00:00"
      }
     ],
     "places": [
      {
       "name": "פאלם ביץ', ארצות הברית",
       "lat": 26.628,
       "lon": -80.4494
      }
     ]
    },
    {
     "id": "IRAN-12231731-02",
     "title": "פגיעות של מכליות במוקשים ימיים במצר הורמוז ובמימי המפרץ",
     "summary": "הזרוע הימית של משמרות המהפכה הודיעה כי מכלית גז פגעה במוקש ועלתה באש בקצה המזרחי של מצר הורמוז לאחר שלטענתה הפרה הנחיות, זאת בהמשך לדיווח על שש מכליות נפט שנפגעו ממוקשים מאז הלילה הקודם. במקביל, ממשלת עיראק שלחה צוות לטהרן לחקור תקיפות כטב\"מים על מכליות במימי המפרץ.",
     "axis": "איראן - המפרץ ומצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T10:32:15+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-23T10:32:15+00:00",
     "last_update_at": "2026-12-23T16:30:09+00:00",
     "what_is_not_verified": "זהות הגורמים שהטמינו את המוקשים או שיגרו את הכטב\"מים לעבר כלי השיט אינה מאומתת רשמית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_731c56b44a066b8f",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irans-navy-says-another-vessel-hits-mine-catches-fire-near-hormuz",
       "published_at": "2026-12-23T16:30:09+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_731c56b44a066b8f",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iraq-orders-team-iran-implying-blame-tanker-attacks",
       "published_at": "2026-12-23T10:32:15+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12231731-03",
     "title": "תקיפת כטב\"ם אמריקנית נגד מפקדים איראנים ובכיר מיליציה בדרום עיראק",
     "summary": "תקיפת כלי טיס בלתי מאויש שיוחסה לארצות הברית פגעה ברכב במחוז ד'י קאר וגרמה למותם של מפקדים ממשמרות המהפכה האיראניים ובכיר בגדודי חיזבאללה. הממשל העיראקי גינה את הפגיעה בריבונותו, ומשמרות המהפכה איימו בתגובה נחרצת.",
     "axis": "ארה\"ב - שלוחות איראן בעיראק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T20:27:11+00:00",
     "last_update_at": "2026-12-23T01:23:46+00:00",
     "what_is_not_verified": "מספר ההרוגים המדויק מקרב משמרות המהפכה (שלושה או ארבעה) שנוי במחלוקת בין הדיווחים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612231428",
       "published_at": "2026-12-23T01:23:46+00:00"
      },
      {
       "source_id": "src_lwj",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.longwarjournal.org/archives/2026/12/iraq-condemns-reported-us-drone-strike-as-baghdad-increases-pressure-on-kataib-hezbollah.php",
       "published_at": "2026-12-22T20:33:24+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95440",
       "published_at": "2026-12-22T20:27:11+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12231731-04",
     "title": "דיווח על חיסול מדען נשק בטהרן ואיומי ענישה מצד איראן",
     "summary": "מקורות לא רשמיים דיווחו כי ישראל חיסלה מדען בתחום הנשק הכימי בטהרן. במקביל, דובר משרד ההגנה של איראן הצהיר כי ענישת האחראים להתנקשויות באזרחים איראנים היא בלתי נמנעת.",
     "axis": "ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T12:21:03+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T12:21:03+00:00",
     "last_update_at": "2026-12-23T15:39:35+00:00",
     "what_is_not_verified": "עצם ביצוע החיסול של מדען הנשק הכימי וזהות המבצעים לא אושרו על ידי אף גורם רשמי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_dcfac8727afe1b8f",
       "url": "https://en.irna.ir/news/86357618/Punishment-of-those-behind-assassinations-inevitable-Defense",
       "published_at": "2026-12-23T15:39:35+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "fh_dcfac8727afe1b8f",
       "url": "https://t.me/lelotsenzura/95446",
       "published_at": "2026-12-23T12:21:03+00:00"
      }
     ],
     "places": [
      {
       "name": "טהרן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12231731-05",
     "title": "מצור ימי וסנקציות כלכליות של ארצות הברית על יצוא הנפט האיראני",
     "summary": "הסנקציות הכלכליות והמצור הימי האמריקני על נמלי איראן הובילו לצניחה דרמטית ביצוא הנפט הימי שלה כמעט לאפס, לפגיעה חמורה בערך הריאל ולעליית האינפלציה, בעוד טהרן מנסה לבנות עמידות כלכלית.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T11:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-23T11:00:00+00:00",
     "last_update_at": "2026-12-23T17:26:41+00:00",
     "what_is_not_verified": "האומדנים המדויקים על שיעור האינפלציה והיקף שחיקת היצוא מבוססים על הערכות מכוני מחקר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_fdd",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.fdd.org/in_the_news/how-the-u-s-blockade-has-crushed-irans-oil-exports/",
       "published_at": "2026-12-23T17:26:41+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/opinions/2026/12/23/irans-strategy-for-a-wider-war-and-building-economic-resilience?traffic_source=rss",
       "published_at": "2026-12-23T15:43:05+00:00"
      },
      {
       "source_id": "src_fdd",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.fdd.org/analysis/tehrans-theory-of-victory/",
       "published_at": "2026-12-23T11:00:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12231731-06",
     "title": "החמרת עונש מאסר בישראל בגין מגע עם סוכן מודיעין איראני",
     "summary": "בית המשפט העליון בישראל החמיר את עונשו של אזרח ישראלי שהורשע במגע עם סוכן חוץ ובקשירת קשר לאיומים לארבע שנים וחצי מאסר, בציינו את הצורך בהרתעה מול מאמצי הגיוס של המודיעין האיראני.",
     "axis": "ישראל - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T16:32:34+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T16:32:34+00:00",
     "last_update_at": "2026-12-23T16:32:34+00:00",
     "what_is_not_verified": "פרטי המשימות המדויקות שהוטלו על האזרח אינם מפורטים במלואם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/law/article/22128970",
       "published_at": "2026-12-23T16:32:34+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "הטענה לפיה ישראל חיסלה מדען נשק כימי בטהרן אינה מאומתת על ידי גורם רשמי",
    "מידע מודיעיני אודות מזימה איראנית לחיסול מוקתדא א-סדר במבצע דגל כוזב",
    "מידת המעורבות הישירה של איראן בהנחת המוקשים הימיים או בשיגור הכטב\"מים לעבר מכליות במימי המפרץ",
    "מספר ההרוגים המדויק בתקיפת הכטב\"ם בדרום עיראק (שלושה או ארבעה אנשי משמרות המהפכה)"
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
     "value": 3.3086,
     "unit": "ILS",
     "change_pct": -1.26,
     "source_id": "src_ecb",
     "as_of": "2026-12-23T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ארצות הברית",
     "declared": [
      "אין תוכנית מיידית לפעולה צבאית נוספת נגד איראן",
      "המשך אכיפת סנקציות ומצור ימי לפגיעה בהכנסות הנפט של המשטר האיראני"
     ],
     "inferred": [
      "שאיפה לסיים את המערכה הצבאית בתנאים שיוצגו כהישג מבלי להיגרר להסלמה מתמשכת מדי כמה חודשים",
      "הרתעת המיליציות והכוחות האיראניים בעיראק ובאזור מפני פגיעה באנשי וכוחות ארצות הברית"
     ],
     "forecast": [
      "ארצות הברית תימנע מתקיפות רחבות היקף בתוך שטח איראן בטווח הזמן המיידי",
      "יימשך שימוש בסיכולים ממוקדים נקודתיים בעיראק במקרה של איומים על כוחותיה"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הצבת יעד למניעת השגת נשק גרעיני בידי איראן",
      "אזהרה כי איראן תשלם מחיר כבד על כל תקיפה בנשק שאינו קונבנציונלי"
     ],
     "inferred": [
      "חתירה לשמירה על חופש פעולה צבאי מול איראן בתיאום מלא עם הממשל האמריקני",
      "המשך פעילות סיכול חשאית נגד תוכניות נשק ואיסוף מודיעין של איראן"
     ],
     "forecast": [
      "ישראל תתמקד בתיאום מהלכים מול וושינגטון ותימנע מפעולה חד-צדדית גלויה בעומק איראן כל עוד ארה\"ב מתנגדת",
      "תימשך הפעילות לסיכול רשתות ריגול וגיוס אזרחים מבית"
     ]
    },
    {
     "actor": "איראן",
     "declared": [
      "ענישה בלתי נמנעת ותגובה נחרצת נגד ארצות הברית וישראל על חיסול אנשיה",
      "המשך עמידה איתנה במערכה עד להודאת ארצות הברית בתבוסתה"
     ],
     "inferred": [
      "שימוש בשיבוש נתיבי השיט במצר הורמוז ובמפרץ כמנוף לחץ נגד הסנקציות והמצור הימי",
      "בניית עמידות כלכלית וארגון מחדש של המשק כדי לשרוד את המצור הכלכלי"
     ],
     "forecast": [
      "איראן תמשיך להפעיל לחץ עקיף בנתיבי השיט תוך שמירה על עמימות לגבי אחריותה הישירה",
      "טהרן תנסה להגיב באופן נקודתי נגד יעדים אמריקניים או ישראליים באמצעות שלוחותיה באזור"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/opinions/2026/12/23/irans-strategy-for-a-wider-war-and-building-economic-resilience?traffic_source=rss",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/trump-eisenkot-trade-israel-give-ground-syria-win-opening-new-gaza-op",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/videos/crjee3qwk3kyo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    },
    {
     "source_id": "src_fdd",
     "url": "https://www.fdd.org/analysis/tehrans-theory-of-victory/",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261223-trump-says-no-immediate-plan-for-new-strikes-on-iran-after-meeting-eisenkot",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/22/donald-trump-israel-gadi-eisenkot-mar-a-lago",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612231428",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86357618/Punishment-of-those-behind-assassinations-inevitable-Defense",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/law/article/22128970",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    },
    {
     "source_id": "src_lwj",
     "url": "https://www.longwarjournal.org/archives/2026/12/iraq-condemns-reported-us-drone-strike-as-baghdad-increases-pressure-on-kataib-hezbollah.php",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iraq-orders-team-iran-implying-blame-tanker-attacks",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135781",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95446",
     "accessed_at": "2026-12-23T17:31:21+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-23T00:40:31+00:00",
  "changes": {
   "IRAN-12231731-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגישת טראמפ ואיזנקוט והצהרה על היעדר תוכנית מיידית לתקיפה באיראן",
    "score": 1.0
   },
   "IRAN-12231731-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "עימותים ופגיעות בכלי שיט במצר הורמוז ומול חופי עיראק",
    "score": 0.65
   },
   "IRAN-12231731-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפת כלי טיס בלתי מאויש בעיראק ואיומי תגובה של משמרות המהפכה נגד ארצות הברית",
    "score": 1.0
   },
   "IRAN-12231731-04": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "דריכות ביטחונית בטהרן בעקבות חיסול מומחה טילים בליסטיים",
    "score": 0.817
   },
   "IRAN-12231731-05": {
    "kind": "new"
   },
   "IRAN-12231731-06": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-23T1743__ukraine-202612231743.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-23T17:43:15+00:00",
   "window": {
    "from": "2026-12-22T17:43:15+00:00",
    "to": "2026-12-23T17:43:15+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612231743"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה הגיעה לשיא של תקיפות אוויריות וקרקעיות בשעות שקדמו לכניסתה לתוקף של הפסקת אש זמנית לרגל חג המולד. צבא רוסיה ביצע הפצצות מסיביות על קייב, זפוריז'יה ותשתיות אסטרטגיות, וכן הסתערות ממוכנת בחזית הדרום, בעוד אוקראינה הגיבה בניסיונות שיגור טילים לעומק שטח רוסיה. במקביל לתמרונים הצבאיים, שני הצדדים השלימו מגעים לתיאום מועד נצירת האש ומדינות אירופה הגבירו את צעדי ההגנה והאכיפה בגבולותיהן.",
   "fronts": [
    {
     "name": "ציר קייב והעורף האוקראיני",
     "status": "מתקפה אווירית רוסית כבדה של טילים וכטב\"מים על תשתיות אנרגיה, תחבורה ומבני מגורים"
    },
    {
     "name": "ציר אוריחיב (חזית זפוריז'יה)",
     "status": "הסתערות ממוכנת רוסית של עשרות כלי רכב ועימותים סביב נובודניליבקה לשיפור עמדות"
    },
    {
     "name": "העורף הרוסי (מחוז לנינגרד ומייקופ)",
     "status": "כוננות טילי נ\"מ בעקבות ניסיונות תקיפה אוקראיניים באמצעות טילים מייצור עצמי"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12231743-01",
     "title": "מתקפה אווירית רוסית נרחבת על קייב ותשתיות אוקראיניות",
     "summary": "צבא רוסיה שיגר מטחי טילים וכטב\"מים לעבר הבירה קייב ואזורים נוספים, שפגעו במבני מגורים, בגשרים, ברשתות אנרגיה ובתחנה ההידרואלקטרית, וגרמו למותם ולפציעתם של עשרות בני אדם שעות ספורות לפני כניסת הפסקת האש לתוקף.",
     "axis": "חזית האוויר והעורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T04:30:04+00:00",
     "last_update_at": "2026-12-23T17:32:00+00:00",
     "what_is_not_verified": "היקף הפגיעה המדויק בסכר תחנת הכוח ההידרואלקטרית בקייב ומספר הנפגעים הכולל ברחבי אוקראינה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/23/ukraine-says-russian-forces-tried-to-damage-dam-at-kyiv-hydroelectric-plant",
       "published_at": "2026-12-23T17:32:00+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2240223",
       "published_at": "2026-12-23T17:21:34+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/22/at-least-six-killed-in-zaporizhzhia-by-russian-attacks-as-kyiv-also-hit",
       "published_at": "2026-12-23T17:21:09+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50673",
       "published_at": "2026-12-23T17:02:39+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4198330-russian-drone-crashes-into-international-organisations-building-in-central-kyiv.html",
       "published_at": "2026-12-23T16:58:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4198329-russian-mass-attack-on-kyiv-kills-eight-and-injures-more-than-35.html",
       "published_at": "2026-12-23T16:27:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/23/8069165/",
       "published_at": "2026-12-23T16:12:00+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22118184",
       "published_at": "2026-12-23T14:57:52+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4198268-injuries-from-russian-attack-on-kyiv-region-rise-to-three.html",
       "published_at": "2026-12-23T14:57:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/video/2026/dec/23/when-will-this-finally-end-10-killed-in-ukraine-hours-before-christmas-truce-video",
       "published_at": "2026-12-23T13:13:07+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50662",
       "published_at": "2026-12-23T04:30:04+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      },
      {
       "name": "וישהורוד, אוקראינה",
       "lat": 50.5824,
       "lon": 30.4851
      }
     ]
    },
    {
     "id": "UKRAINE-12231743-02",
     "title": "תקיפות כטב\"מים רוסיים בעיר זפוריז'יה",
     "summary": "פגיעות של כלי טיס בלתי מאוישים רוסיים במחוז דניפרובסקי בעיר זפוריז'יה גרמו לשריפות בבניין רב-קומות, לפגיעה באזרחים ולהרוגים ופצועים.",
     "axis": "חזית זפוריז'יה והעורף",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T13:13:07+00:00",
     "last_update_at": "2026-12-23T17:40:58+00:00",
     "what_is_not_verified": "מספר הנפגעים וההרוגים המדויק מתקיפות הכטב\"מים בזפוריז'יה במועדים השונים במהלך היום.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4198359-two-injured-in-fresh-drone-attack-on-zaporizhzhia.html",
       "published_at": "2026-12-23T17:40:58+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/23/8069174/",
       "published_at": "2026-12-23T16:53:00+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cqgkk722013zo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-23T13:37:26+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/video/2026/dec/23/when-will-this-finally-end-10-killed-in-ukraine-hours-before-christmas-truce-video",
       "published_at": "2026-12-23T13:13:07+00:00"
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
     "id": "UKRAINE-12231743-03",
     "title": "הסתערות ממוכנת של כוחות רוסיה בציר אוריחיב",
     "summary": "הכוחות הרוסיים ביצעו מתקפה ממוכנת באמצעות עשרות כלי רכב, נגמ\"שים, אופנועים ורכבי שטח לעבר נובודניליבקה, בניסיון לשפר עמדות טקטיות טרם תחילת הפסקת האש.",
     "axis": "ציר אוריחיב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-23T17:12:00+00:00",
     "last_update_at": "2026-12-23T17:12:00+00:00",
     "what_is_not_verified": "מספר כלי הרכב המשוריינים המדויק שהושמד או נפגע על ידי כוחות ההגנה האוקראיניים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/23/8069177/",
       "published_at": "2026-12-23T17:12:00+00:00"
      }
     ],
     "places": [
      {
       "name": "נובודניליבקה, אוקראינה",
       "lat": 47.9645,
       "lon": 32.8014
      },
      {
       "name": "אוריחיב, אוקראינה",
       "lat": 47.5754,
       "lon": 35.7855
      }
     ]
    },
    {
     "id": "UKRAINE-12231743-04",
     "title": "תיאום וקביעת לוח זמנים להפסקת אש לחג המולד",
     "summary": "הצדדים סיכמו על הפסקת אש שתחל בשעה 23:01, לאחר התייעצויות נוספות בין המשלחות ובתווך אמריקאי, כאשר שני הצדדים הצהירו על כוונתם לקיים אותה לצד אזהרות מפני הפרות.",
     "axis": "משא ומתן ומדיני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T16:20:36+00:00",
     "last_update_at": "2026-12-23T17:15:50+00:00",
     "what_is_not_verified": "האם הפסקת האש אכן תיושם באופן מלא בפועל על ידי כלל הכוחות בשטח.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2240221",
       "published_at": "2026-12-23T17:15:50+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4198351-ceasefire-to-begin-at-1101-pm-arakhamia-publishes-updated-schedule-following-further-talks-with-russia.html",
       "published_at": "2026-12-23T17:12:30+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/christmas-ceasefire-to-begin-at-11-01-p-m-kyiv-time-as-russias-mass-attack-continues/",
       "published_at": "2026-12-23T16:20:36+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12231743-05",
     "title": "שיגור טילים אוקראיניים לעבר מטרות ברוסיה ויירוטם",
     "summary": "אוקראינה דיווחה על תקיפה מוצלחת ראשונה באמצעות טיל בליסטי מייצור עצמי, בעוד ברוסיה דיווחו על הפלת טילים אוקראיניים במחוז לנינגרד מעל אגם לדוגה וכן במייקופ.",
     "axis": "העורף הרוסי וחזית הטילים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T20:04:03+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T20:04:03+00:00",
     "last_update_at": "2026-12-23T17:18:02+00:00",
     "what_is_not_verified": "סוג הטיל שפגע או יורט במדויק, מיקום היעד המדויק שנפגע לפי טענת אוקראינה, ומסלול מעופו של הטיל במרחב האווירי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50674",
       "published_at": "2026-12-23T17:18:02+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/society/2240191",
       "published_at": "2026-12-23T16:30:34+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/23/ukrainian-missile-shot-down-over-russia-s-leningrad-region-for-first-time-since-start-of-war",
       "published_at": "2026-12-23T11:24:39+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/23/ukraine-war-briefing-kyiv-strikes-russia-with-first-locally-made-ballistic-missile-imf-warns-of-mounting-debt",
       "published_at": "2026-12-23T02:16:54+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/videos/c9lyylzgen4xo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-22T20:04:03+00:00"
      }
     ],
     "places": [
      {
       "name": "מייקופ, רוסיה",
       "lat": 44.6062,
       "lon": 40.1041
      }
     ]
    },
    {
     "id": "UKRAINE-12231743-06",
     "title": "חשיפת פרשת שוחד בבניית מיגון למתקני אנרגיה במחוז קייב",
     "summary": "רשויות המאבק בשחיתות באוקראינה חשפו מנגנון שוחד שבו היו מעורבים סגן שר לשעבר וקצין שירות הביטחון, אשר קיבלו כספים ורכב תמורת קידום תשלומים לקבלני ביצורים לתחנות כוח.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T16:46:00+00:00",
     "last_update_at": "2026-12-23T16:46:00+00:00",
     "what_is_not_verified": "האם שר השיקום הנוכחי שביתו נסרק מעורב ישירות בפרשה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/23/8069173/",
       "published_at": "2026-12-23T16:46:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12231743-07",
     "title": "חקיקת הגבלות בליטא על אזרחי רוסיה ובלארוס",
     "summary": "הפרלמנט של ליטא אישר תיקוני חקיקה המחייבים אזרחים רוסים ובלארוסים לגנות בכתב את המלחמה באוקראינה כתנאי לפעילות ציבורית, ואוסרים עליהם לרכוש נדל\"ן סמוך למתקנים ביטחוניים.",
     "axis": "סנקציות והזירה הבינלאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T09:51:22+00:00",
     "last_update_at": "2026-12-23T15:37:00+00:00",
     "what_is_not_verified": "אופן האכיפה המלא של התיקונים שייכנסו לתוקף בתחילת שנת 2027.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/23/8069157/",
       "published_at": "2026-12-23T15:37:00+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/23/lithuania-requires-russian-artists-to-sign-declaration-condemning-russia-s-aggression-against-ukraine",
       "published_at": "2026-12-23T09:51:22+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12231743-08",
     "title": "חתימת חוזה להרחבת מערך זיהוי כטב\"מים בגבולות פולין",
     "summary": "משמר הגבול הפולני חתם על הסכם בהיקף של יותר מ-45 מיליון אירו לפריסת מערכת גילוי כלי טיס בלתי מאוישים לאורך הגבולות עם רוסיה, בלארוס ואוקראינה.",
     "axis": "סיוע ביטחוני וגבולות נאט\"ו",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T15:52:00+00:00",
     "last_update_at": "2026-12-23T15:52:00+00:00",
     "what_is_not_verified": "האם המערכת תהיה פעילה ומבצעית באופן מלא בכל 1,200 הקילומטרים לפני סוף השנה הבאה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/23/8069159/",
       "published_at": "2026-12-23T15:52:00+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת אוקראינה בדבר דיוק ופגיעה של 100% בתקיפת הטיל הבליסטי הראשון מייצור עצמי",
    "טענות על מסלול מעוף של טיל אוקראיני דרך שטח מדינות ברית נאט\"ו בדרכו לצפון-מערב רוסיה",
    "מספר ההרוגים והפצועים הכולל ברחבי אוקראינה במתקפה הרוסית לפני הפסקת האש (דיווחים שנעים בין 10, 14 ו-19 הרוגים)"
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
     "value": 1.0678,
     "unit": "USD",
     "change_pct": -0.11,
     "source_id": "src_ecb",
     "as_of": "2026-12-23T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "עמידה בהסכם הפסקת האש לחגים תוך מתן תגובה צבאית לכל הפרה אוקראינית",
      "פגיעה בגשרים ובתשתיות תחבורה המשמשים להעברת אמצעי לחימה לצבא אוקראינה"
     ],
     "inferred": [
      "הסבת נזק מרבי למערך החשמל והתשתיות בקייב לפני עצירת האש",
      "תפיסת עמדות טקטיות משופרות בקו המגע באמצעות תקיפות ממוכנות ברגע האחרון"
     ],
     "forecast": [
      "המשך תגובות אש מקומיות במידה ותזהה תנועות כוחות אוקראיניים בקו המגע",
      "חידוש מתקפות עומק על תשתיות אסטרטגיות לאחר תום ימי הפסקת האש"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "קיום הפסקת האש החל מהשעה 23:01 בהתאם להסכמות",
      "פיתוח יכולות ייצור עצמאיות של טילים בליסטיים וכלי טיס בלתי מאוישים להפחתת התלות בחוץ"
     ],
     "inferred": [
      "הפגנת יכולת פגיעה בעומק רוסיה כדי לבסס מאזן הרתעה לקראת הפסקת האש",
      "השגת מרווח נשימה לייצוב משק האנרגיה ושיקום תשתיות אספקת המים והחימום"
     ],
     "forecast": [
      "מיקוד מאמצים בהגנה אווירית וקליטת מיירטים נוספים מארצות הברית",
      "קידום חילופי שבויים מתוכננים במהלך ימי הרגיעה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/videos/c9lyylzgen4xo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-23T17:43:15+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/23/ukraine-war-briefing-kyiv-strikes-russia-with-first-locally-made-ballistic-missile-imf-warns-of-mounting-debt",
     "accessed_at": "2026-12-23T17:43:15+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22118184",
     "accessed_at": "2026-12-23T17:43:15+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/christmas-ceasefire-to-begin-at-11-01-p-m-kyiv-time-as-russias-mass-attack-continues/",
     "accessed_at": "2026-12-23T17:43:15+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/23/lithuania-requires-russian-artists-to-sign-declaration-condemning-russia-s-aggression-against-ukraine",
     "accessed_at": "2026-12-23T17:43:15+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/23/8069159/",
     "accessed_at": "2026-12-23T17:43:15+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/society/2240191",
     "accessed_at": "2026-12-23T17:43:15+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50674",
     "accessed_at": "2026-12-23T17:43:15+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4198351-ceasefire-to-begin-at-1101-pm-arakhamia-publishes-updated-schedule-following-further-talks-with-russia.html",
     "accessed_at": "2026-12-23T17:43:15+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-23T00:41:47+00:00",
  "changes": {
   "UKRAINE-12231743-01": {
    "kind": "possible",
    "prev": "פגיעות כטב\"מים וטילים בבירה קייב",
    "score": 0.633
   },
   "UKRAINE-12231743-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות והרס גשרים בזפוריז'יה",
    "score": 0.817
   },
   "UKRAINE-12231743-03": {
    "kind": "new"
   },
   "UKRAINE-12231743-04": {
    "kind": "new"
   },
   "UKRAINE-12231743-05": {
    "kind": "possible",
    "prev": "שימוש מבצעי ראשון בטיל בליסטי מפיתוח אוקראיני",
    "score": 0.4
   },
   "UKRAINE-12231743-06": {
    "kind": "new"
   },
   "UKRAINE-12231743-07": {
    "kind": "new"
   },
   "UKRAINE-12231743-08": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-23T1751__north-202612231751.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-23T17:51:51+00:00",
   "window": {
    "from": "2026-12-22T17:51:51+00:00",
    "to": "2026-12-23T17:51:51+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "north-202612231751"
   },
   "summary": "צה\"ל שומר על אזורי חיץ קרקעיים בדרום לבנון ובדרום-מערב סוריה, תוך ביצוע תקיפות ממוקדות בבקאע ופעילות מעצרים וחישוף מעבר לקווי הגבול. במקביל, המערכת הפוליטית בלבנון מצויה במתיחות פנימית גוברת לנוכח התנגדות עממית עיקשת של חיזבאללה לדרישות הממשלה לפירוק נשקו וסיום מנדט יוניפי\"ל הקרב. בסוריה, המשטר החדש בראשות א-שרע מתמודד עם נוכחות כוחות ישראליים במרחב החרמון וקוניטרה, ומנהל מגעים מדיניים וביטחוניים לייצוב הגבולות והסדרת בסיסים זרים.",
   "fronts": [
    {
     "name": "דרום לבנון (אזור החיץ והקו הצהוב)",
     "status": "נוכחות פעילה של צה\"ל הכוללת סריקות, שימוש בחומרי נפץ ושמירה על רצועת ביטחון מול תשתית חיזבאללה"
    },
    {
     "name": "בקעת הלבנון (אל-בקאע)",
     "status": "תקיפות אוויריות ממוקדות של צה\"ל נגד תשתיות ייצור ושיקום טילים של חיזבאללה"
    },
    {
     "name": "הזירה הפנים-לבנונית (ביירות)",
     "status": "משבר פוליטי ועימותים סביב דרישת הממשלה לפירוק נשק חיזבאללה, המלווים בהפגנות המוניות וחסימות עורקי תחבורה"
    },
    {
     "name": "דרום-מערב סוריה (קוניטרה והחרמון)",
     "status": "פשיטות ומעצרים נקודתיים של צה\"ל ביישובי הגבול לצד מגעים מדיניים להסדרי ביטחון ושאלת נסיגה עתידית"
    },
    {
     "name": "צפון סוריה ומרחב ההשפעה הטורקי",
     "status": "היערכות טורקית והידוק מגעים צבאיים ודיפלומטיים מול דמשק ברקע מבוי סתום בשילוב הכוחות הכורדיים"
    }
   ],
   "events": [
    {
     "id": "NORTH-12231751-01",
     "title": "תקיפת צה\"ל באתר צבאי לייצור טילים של חיזבאללה בבקאע",
     "summary": "חיל האוויר הישראלי תקף רכיבים באתר צבאי של חיזבאללה ששימש לייצור טילים באזור ג'נתא שבבקאע, במטרה לסכל שיקום יכולות ייצור נשק לאחר שזוהתה פעילות פעילי הארגון במקום.",
     "axis": "ישראל–לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T09:25:53+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T09:25:53+00:00",
     "last_update_at": "2026-12-23T14:54:55+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת שנגרמה באתר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25884",
       "published_at": "2026-12-23T10:24:59+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135785",
       "published_at": "2026-12-23T14:54:55+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95444",
       "published_at": "2026-12-23T09:25:53+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'נתא, לבנון",
       "lat": 33.8391,
       "lon": 36.0996
      },
      {
       "name": "א-נבי שית, לבנון",
       "lat": 33.8887,
       "lon": 36.1181
      }
     ]
    },
    {
     "id": "NORTH-12231751-02",
     "title": "הפגנות וחסימות צירים של תומכי חיזבאללה בביירות נגד פירוק הנשק",
     "summary": "תומכי ארגון חיזבאללה חסמו צירים מרכזיים בביירות, כולל הגישה לשדה התעופה הבינלאומי, במחאה על ניסיונות ממשלת לבנון לפעול לפירוק הארגון מנשקו.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-23T08:10:13+00:00",
     "last_update_at": "2026-12-23T16:56:28+00:00",
     "what_is_not_verified": "היקף הנפגעים בעימותים המדווחים עם כוחות הביטחון",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_bbc",
       "url": "https://www.bbc.co.uk/news/articles/cme33zrnk2ero?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-23T16:56:28+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_bbc",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/23/people-in-lebanon-adapt-to-protests-and-road-closures?traffic_source=rss",
       "published_at": "2026-12-23T16:38:11+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_bbc",
       "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-protests-escalate-lebanon-pm-vows-tougher-response-what-know",
       "published_at": "2026-12-23T15:40:19+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_bbc",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/23/hezbollah-supporters-cripple-traffic-in-beirut-with-roadblock-protests?traffic_source=rss",
       "published_at": "2026-12-23T13:27:48+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_bbc",
       "url": "https://www.france24.com/en/middle-east/20261223-hezbollah-supporters-block-roads-in-escalated-anti-government-protests-in-beirut",
       "published_at": "2026-12-23T08:10:13+00:00"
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
     "id": "NORTH-12231751-03",
     "title": "מעצר חמישה תושבים ופשיטות של צה\"ל בדרום-מערב סוריה",
     "summary": "כוחות צה\"ל נכנסו לכפר רוויחינה במחוז קוניטרה, עצרו חמישה חקלאים ורועי צאן תוך שימוש בירי, במקביל לפיצוץ מוקשים לאורך קו הגבול, ופעלו בכפרים מעריה ואל-חוריה.",
     "axis": "ישראל–סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T17:11:19+00:00",
     "last_update_at": "2026-12-23T17:11:19+00:00",
     "what_is_not_verified": "מצבם של העצורים והאם הופעל נגדם כוח פיזי בעת המעצר כפי שטוענים גורמים מקומיים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-forces-abduct-five-men-southwestern-syria",
       "published_at": "2026-12-23T17:11:19+00:00"
      }
     ],
     "places": [
      {
       "name": "מעריה, סוריה",
       "lat": 32.7646,
       "lon": 35.7994
      },
      {
       "name": "אל-חוריה, סוריה",
       "lat": 36.2579,
       "lon": 38.8643
      }
     ]
    },
    {
     "id": "NORTH-12231751-04",
     "title": "פעילות חבלה וסריקות צה\"ל בדרום לבנון",
     "summary": "הצבא הישראלי ביצע פעולות סריקה נרחבות תוך הפעלת חומרי נפץ וירי מקלעים באזור אל-חיאם, ופיצוץ נרשם גם במרחב ואדי זבקין.",
     "axis": "ישראל–לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T16:43:41+00:00",
     "last_update_at": "2026-12-23T16:43:41+00:00",
     "what_is_not_verified": "מטרות הפיצוצים המדויקות והיקף הנזק בשטח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_nna",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-forces-set-explosives-southern-lebanon",
       "published_at": "2026-12-23T16:43:41+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-חיאם, לבנון",
       "lat": 33.3272,
       "lon": 35.609
      }
     ]
    },
    {
     "id": "NORTH-12231751-05",
     "title": "נאום מזכ\"ל חיזבאללה למשתתפי עצרת התמיכה בביירות",
     "summary": "מזכ\"ל חיזבאללה נעים קאסם פנה באיגרת תודה להמונים שהפגינו בכיכר ריאד א-סולח ובכיכר השהידים בביירות, ושיבח את עמידתם האיתנה והמחויבות להגנה על ההתנגדות ושחרור האדמות.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T14:55:23+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T14:55:23+00:00",
     "last_update_at": "2026-12-23T17:29:07+00:00",
     "what_is_not_verified": "מספרי המשתתפים המדויקים בעצרת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_c56a7fa220c4cd60",
       "url": "https://english.almanar.com.lb/article/166787/",
       "published_at": "2026-12-23T17:29:07+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_c56a7fa220c4cd60",
       "url": "https://english.almanar.com.lb/article/166752/",
       "published_at": "2026-12-23T14:55:23+00:00"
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
     "id": "NORTH-12231751-06",
     "title": "היערכות לבנונית לסיום מנדט יוניפי\"ל ובחינת סיוע איטלקי",
     "summary": "נשיא לבנון ג'וזף עון הצהיר על נכונות לקבל תמיכה מאיטליה ומדינות אירופיות נוספות להסדרי ביטחון ושמירת היציבות בדרום לבנון בעקבות פקיעת מנדט יוניפי\"ל בסוף דצמבר.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T13:38:49+00:00",
     "last_update_at": "2026-12-23T17:06:04+00:00",
     "what_is_not_verified": "הרכב ומבנה הכוח הרב-לאומי העתידי והאם המהלך יאושר בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/lebanon-welcomes-italy-s-readiness-to-support-post-unifil-security-arrangements/4169016",
       "published_at": "2026-12-23T17:06:04+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135782",
       "published_at": "2026-12-23T13:38:49+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום לבנון, לבנון",
       "lat": 33.2481,
       "lon": 35.5119
      }
     ]
    },
    {
     "id": "NORTH-12231751-07",
     "title": "שיחות פגישת איזנקוט וטראמפ בנושאי לבנון, סוריה והסדרי הביטחון",
     "summary": "ראש ממשלת ישראל גדי איזנקוט נועד עם נשיא ארה\"ב דונלד טראמפ בפלורידה; השניים דנו בהסדר ביטחוני מול סוריה (הנהגת א-שרע), באי-נסיגה מיידית מלבנון, ובהיעדר תוכנית לתקיפות מיידיות באיראן.",
     "axis": "ישראל–סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T00:39:40+00:00",
     "last_update_at": "2026-12-23T17:39:12+00:00",
     "what_is_not_verified": "פרטי הפשרות הטריטוריאליות וההסכמות המדויקות סביב אזורי הביטחון",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_ynet",
       "url": "https://www.ynet.co.il/news/article/b1fjzfywqg",
       "published_at": "2026-12-23T17:39:12+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_ynet",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22127948",
       "published_at": "2026-12-23T15:05:19+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_ynet",
       "url": "https://www.middleeasteye.net/news/hamas-dismantling-not-discussion-eisenkot-tells-trump",
       "published_at": "2026-12-23T12:51:09+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_ynet",
       "url": "https://www.france24.com/en/middle-east/20261223-trump-says-no-immediate-plan-for-new-strikes-on-iran-after-meeting-eisenkot",
       "published_at": "2026-12-23T00:39:40+00:00"
      }
     ],
     "places": [
      {
       "name": "פאלם ביץ', ארצות הברית",
       "lat": 26.628,
       "lon": -80.4494
      }
     ]
    },
    {
     "id": "NORTH-12231751-08",
     "title": "התקדמות במגעים להסדרת מעמד הבסיסים הצבאיים של רוסיה בסוריה",
     "summary": "סגן שר החוץ הרוסי מסר כי רוסיה מקווה לחתום בקרוב על הסכם להסדרת מעמד בסיסיה הצבאיים בסוריה, נושא שצפוי לעלות בביקור שר החוץ הסורי במוסקבה.",
     "axis": "סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T16:03:24+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-23T16:03:24+00:00",
     "last_update_at": "2026-12-23T16:03:24+00:00",
     "what_is_not_verified": "מועד החתימה ותנאי ההסכם הסופיים של הבסיסים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/russia-hopes-to-sign-deal-on-status-of-military-bases-in-syria-soon-official/4168962",
       "published_at": "2026-12-23T16:03:24+00:00"
      }
     ],
     "places": [
      {
       "name": "מוסקבה, רוסיה",
       "lat": 55.7505,
       "lon": 37.6175
      }
     ]
    }
   ],
   "not_verified": [
    "טענות על הכאת עצורים סורים בידי כוחות צה\"ל בכפר רוויחינה",
    "הדיווח הזר על כוונת כוח קודס האיראני להתנקש במוקתדא א-סדר במבצע דגל כוזב",
    "היקף הנכונות הישראלית לויתורים טריטוריאליים ספציפיים באזור כתר החרמון",
    "קיומו של מתווה עסקת העברת טילי נ\"מ אס-400 מטורקיה לאינדונזיה (הוכחש רשמית)",
    "מספרם הכולל והמדויק של המפגינים בעצרות חיזבאללה בביירות"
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
     "value": 3.3086,
     "unit": "ILS",
     "change_pct": -1.26,
     "source_id": "src_ecb",
     "as_of": "2026-12-23T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "פירוק היכולות הצבאיות של ארגון חיזבאללה ומניעת שיקום מפעלי ייצור הטילים שלו",
      "החזקת אזורי ביטחון בדרום לבנון ובגבול סוריה להגנה על היישובים עד השגת הסדרים מתאימים",
      "הגעה להסדר ביטחוני מול ההנהגה החדשה בסוריה (א-שרע) על בסיס הסכמות 1974"
     ],
     "inferred": [
      "מניעת התבססות של גורמים עוינים וטורקיה בוואקום השלטוני בלבנון ובסוריה",
      "שימור חופש הפעולה המודיעיני והמבצעי באזור החיץ בסוריה ובלבנון ללא תלות מלאה בכוחות זרים"
     ],
     "forecast": [
      "צה\"ל ימשיך לבצע תקיפות כירורגיות בעומק לבנון כנגד ניסיונות התעצמות של חיזבאללה",
      "ישראל תימנע מנסיגה קרקעית מהירה מגזרת דרום לבנון וסוריה ללא ערבויות ביטחוניות מוצקות"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "שמירה עיקשת על הנשק ועל תפקיד ההתנגדות מפני דרישות הממשלה לפירוקו",
      "המשך המאבק לשחרור כלל השטחים והשבת הריבונות הלבנונית מול הנוכחות הישראלית"
     ],
     "inferred": [
      "הפעלת לחץ אזרחי ופוליטי נרחב ברחובות ביירות כדי להרתיע את ממשלת לבנון מצעדי אכיפה",
      "שיקום הדרגתי של יכולות ייצור האמל\"ח בעומק המדינה תחת מעטה של פעילות אזרחית"
     ],
     "forecast": [
      "הסלמת פעולות המחאה והחסימות בביירות עד כדי שיתוק מתמשך של מוסדות המדינה",
      "הימנעות מעימות חזיתי כולל עם צה\"ל בטווח הזמן המיידי תוך התמקדות בשימור הנכסים האסטרטגיים"
     ]
    },
    {
     "actor": "סוריה (המשטר החדש)",
     "declared": [
      "כיבוד הסכם הפרדת הכוחות משנת 1974 מול ישראל",
      "החזרת הריבונות המלאה ואכיפת החוק על כל שטחי המדינה"
     ],
     "inferred": [
      "השלמה זמנית עם נוכחות צה\"ל באזור החיץ ברמת הגולן במטרה לזכות בלגיטימציה ותמיכה מארה\"ב",
      "מיסוד יחסים מול מוסקבה ואנקרה כדי לייצב את גבולות המדינה והסדרי הביטחון הפנימיים"
     ],
     "forecast": [
      "המשך הידוק שיתוף הפעולה הביטחוני עם טורקיה תוך ניסיון להגיע להבנות שקטות עם ישראל בתיווך אמריקאי"
     ]
    },
    {
     "actor": "טורקיה",
     "declared": [
      "העמקת התיאום הביטחוני והמדיני מול השלטון החדש בדמשק",
      "פירוק המסגרות והמיליציות הכורדיות בצפון סוריה"
     ],
     "inferred": [
      "ביסוס דריסת רגל והשפעה אסטרטגית בלבנון ובסוריה לצורך מילוי הוואקום הביטחוני",
      "שיפור היחסים המדיניים עם ארה\"ב כדי לאפשר רכישת מטוסי קרב מתקדמים"
     ],
     "forecast": [
      "הגברת מאמצי המעורבות בשיקום דרום לבנון והרחבת התיאום הצבאי עם סוריה חרף המבוי הסתום מול הכורדים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/23/hezbollah-supporters-cripple-traffic-in-beirut-with-roadblock-protests?traffic_source=rss",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/166752/",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-protests-escalate-lebanon-pm-vows-tougher-response-what-know",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/russia-hopes-to-sign-deal-on-status-of-military-bases-in-syria-soon-official/4168962",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cme33zrnk2ero?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261223-trump-says-no-immediate-plan-for-new-strikes-on-iran-after-meeting-eisenkot",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22127948",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/news/hamas-dismantling-not-discussion-eisenkot-tells-trump",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/israeli-forces-abduct-five-men-southwestern-syria",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135782",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25884",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95444",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/b1fjzfywqg",
     "accessed_at": "2026-12-23T17:51:51+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-22T11:40:37+00:00",
  "changes": {
   "NORTH-12231751-01": {
    "kind": "new"
   },
   "NORTH-12231751-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנת ענק של תומכי חיזבאללה בביירות ועימות עם כוחות הביטחון",
    "score": 1.0
   },
   "NORTH-12231751-03": {
    "kind": "possible",
    "prev": "דרישה סורית לנסיגת ישראל מדרום סוריה וחזרה להסכם הפרדת הכוחות",
    "score": 0.467
   },
   "NORTH-12231751-04": {
    "kind": "new"
   },
   "NORTH-12231751-05": {
    "kind": "possible",
    "prev": "הוצאת צווי מעצר ובכירים לשעבר נעצרו בחקירת הפיצוץ בנמל ביירות",
    "score": 0.633
   },
   "NORTH-12231751-06": {
    "kind": "same",
    "from": "assessment",
    "to": "shared_root",
    "prev": "התרעת האו\"ם מפני ואקום ביטחוני בעקבות סיום מנדט יוניפיל בדרום לבנון",
    "score": 1.0
   },
   "NORTH-12231751-07": {
    "kind": "new"
   },
   "NORTH-12231751-08": {
    "kind": "new"
   }
  }
 }
};
