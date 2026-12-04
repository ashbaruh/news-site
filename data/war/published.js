/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-03T1208__yemen-202612031208.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-03T12:08:25+00:00",
   "window": {
    "from": "2026-12-02T12:08:25+00:00",
    "to": "2026-12-03T12:08:25+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612031208"
   },
   "summary": "הלחימה בתימן ובמרחב הסובב אותה מתאפיינת בהסלמה עמוקה, הכוללת שיגורי טילים וכטב\"מים מצד החות'ים לעבר סעודיה ופעילות צבאית עצימה בתוך תימן הגורמת לעקירת מאות אלפים. סעודיה ובעלות בריתה נערכות מול האיומים באמצעות שיתופי פעולה הגנתיים אזוריים ותגבור כוחות, בעוד המתיחות מתרחבת גם למרחב הימי בים האדום ובבאב אל-מנדב.",
   "fronts": [
    {
     "name": "חזית סעודיה-החות'ים",
     "status": "פעילה והסלמה בשיגורים לעבר ריאד"
    },
    {
     "name": "חזית פנים תימן",
     "status": "לחימה קרקעית עצימה ועקירת תושבים נרחבת"
    },
    {
     "name": "הזירה הימית בים האדום ובבאב אל-מנדב",
     "status": "מאבק שליטה ואיומים על נתיבי שיט"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12031208-01",
     "title": "נפילת שברי טיל שיוט חות'י בריאד",
     "summary": "שברי טיל שיוט שיורטו נפלו על מגדל משרדים בריאד וגרמו לפציעתם של ארבעה בני אדם.",
     "axis": "ציר סעודיה-החות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T00:12:51+00:00",
     "last_update_at": "2026-12-03T07:51:07+00:00",
     "what_is_not_verified": "היקף הנזק המלא והמבנה המדויק שנפגע אינם מאומתים במלואם מעבר לדיווחים הרשמיים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_04700dbd3d8e7c63",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-175",
       "published_at": "2026-12-03T07:51:07+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_cbc04099eb924a49",
       "url": "https://www.theguardian.com/world/2026/dec/03/four-injured-shrapnel-riyadh-office-tower-saudi-houthi-missile",
       "published_at": "2026-12-03T04:22:31+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_6d52b854e64b9102",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/four-injured-debris-intercepted-houthi-missile-falls-riyadh-tower",
       "published_at": "2026-12-03T02:07:49+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_e2288b0d513bdae7",
       "url": "https://www.sabanew.net/viewstory/156998",
       "published_at": "2026-12-03T00:38:30+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_0dd4b4fafe02f6c3",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/debris-intercepted-houthi-missile-falls-over-riyadh-office-tower",
       "published_at": "2026-12-03T00:12:51+00:00"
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
     "id": "YEMEN-12031208-02",
     "title": "פגיעת כטב\"ם חות'י במשפחת עקורים בלחיג'",
     "summary": "פגיעת כטב\"ם חות'י באוהל של משפחה עקורה במחוז לחג' גרמה למותם של ארבעה ילדים ולפציעתם של שישה נוספים.",
     "axis": "ציר תימן המקומי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T23:52:53+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T23:52:53+00:00",
     "last_update_at": "2026-12-03T07:51:07+00:00",
     "what_is_not_verified": "לא צוינו פרטים נוספים מעבר להודעת משרד ההדעות התימני.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_yemeni_ministry_of_information",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-175",
       "published_at": "2026-12-03T07:51:07+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_yemeni_ministry_of_information",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/four-children-killed-houthi-drone-strikes-yemen-displaced-familys-tent",
       "published_at": "2026-12-03T01:13:23+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_yemeni_ministry_of_information",
       "url": "https://www.sabanew.net/viewstory/156997",
       "published_at": "2026-12-02T23:52:53+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12031208-03",
     "title": "הפלת כטב\"ם סיור במחוז צעדה",
     "summary": "החות'ים טענו שהפילו כטב\"ם סיור ישראלי מסוג אורביטר במרחב האווירי של מחוז צעדה.",
     "axis": "הזירה הישראלית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T15:40:50+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T15:40:50+00:00",
     "last_update_at": "2026-12-02T18:22:28+00:00",
     "what_is_not_verified": "טענת ההפילה והגורם המפעיל של הכטב\"ם לא אומתו בידי גורם ישראלי או חיצוני בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/tankers-attacked-gulf-us-iran-talks-uncertain",
       "published_at": "2026-12-02T18:22:28+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50099",
       "published_at": "2026-12-02T17:39:47+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134642",
       "published_at": "2026-12-02T15:40:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12031208-04",
     "title": "תאונת אימונים בבסיס ימי בסעודיה בה נהרגו קצינים סורים",
     "summary": "מספר קצינים סורים נהרגו ונפצעו בתאונה במהלך תרגיל צבאי בבסיס ימי בסעודיה.",
     "axis": "ציר סעודיה-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T11:10:47+00:00",
     "last_update_at": "2026-12-03T11:10:47+00:00",
     "what_is_not_verified": "מספר ההרוגים המדויק וסיבת התאונה המדויקת לא פורטו במלואם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_dffc5801eff0e5be",
       "url": "https://www.newarab.com/news/several-syrian-officers-killed-military-exercise-saudi",
       "published_at": "2026-12-03T11:10:47+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "תפקידם המבצעי המדויק, היקפם ומשך שהותם של כוחות הצבא הפקיסטניים שהגיעו לסעודיה",
    "הפרטים המלאים והמספר המדויק של קצינים סורים שנהרגו בתאונה בסעודיה",
    "הטענה החות'ית בדבר הפלת כטב\"ם ישראלי מסוג אורביטר בשמי צעדה"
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
     "value": 3.2645,
     "unit": "ILS",
     "change_pct": 0.65,
     "source_id": "src_ecb",
     "as_of": "2026-12-02T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים (אנצאר אללה)",
     "declared": [
      "תמיכה בפלסטינים והמשך התקיפות נגד ישראל וסעודיה",
      "התנגדות לנוכחות זרה בים האדום ובבאב אל-מנדב"
     ],
     "inferred": [
      "הפעלת לחץ צבאי וכלכלי על סעודיה כדי לשבש את שיתופי הפעולה האזוריים שלה",
      "ביסוס שליטה בנתיבי השיט החיוניים ובשטחים נרחבים בתימן"
     ],
     "forecast": [
      "המשך שיגורי טילים וכטב\"מים לעבר יעדים בסעודיה ובמרחב הימי",
      "הגברת הלחימה הקרקעית בתוך תימן למרות המצוקה ההומניטרית"
     ]
    },
    {
     "actor": "סעודיה",
     "declared": [
      "הגנה על ריבונות ממלכת סעודיה ושלמותה הטריטוריאלית",
      "בניית שיתופי פעולה הגנתיים אזוריים ובינלאומיים"
     ],
     "inferred": [
      "בלימת ההשפעה והאיומים מצד החות'ים על תשתיות הליבה של הממלכה",
      "חיזוק קשרים ביטחוניים עם שותפות כמו פקיסטן ומדינות האזור"
     ],
     "forecast": [
      "הרחבת פריסת הכוחות הזרים והמקומיים בשטח סעודיה לצורכי הגנה",
      "הגנה על נתיבי המסחר והיציבות באזור באב אל-מנדב"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/03/four-injured-shrapnel-riyadh-office-tower-saudi-houthi-missile",
     "accessed_at": "2026-12-03T12:08:25+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/four-children-killed-houthi-drone-strikes-yemen-displaced-familys-tent",
     "accessed_at": "2026-12-03T12:08:25+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/several-syrian-officers-killed-military-exercise-saudi",
     "accessed_at": "2026-12-03T12:08:25+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/156997",
     "accessed_at": "2026-12-03T12:08:25+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134642",
     "accessed_at": "2026-12-03T12:08:25+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50099",
     "accessed_at": "2026-12-03T12:08:25+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-02T19:02:52+00:00",
  "changes": {
   "YEMEN-12031208-01": {
    "kind": "new"
   },
   "YEMEN-12031208-02": {
    "kind": "new"
   },
   "YEMEN-12031208-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפלת כטב\"ם ישראלי מעל סעדה",
    "score": 1.0
   },
   "YEMEN-12031208-04": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-04T0040__iran-202612040040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-04T00:40:47+00:00",
   "window": {
    "from": "2026-12-03T00:40:47+00:00",
    "to": "2026-12-04T00:40:47+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "iran-202612040040"
   },
   "summary": "העימות בזירה מתנהל במתכונת של לחץ כלכלי ומצור ימי מצד ארה\"ב וישראל נגד איראן, לצד פעילות צבאית של שלוחיות כמו החות'ים נהדפת לעבר סעודיה ונתיבי השיט. איראן מתמודדת עם קריסה כלכלית, בעוד שותפותיה האזוריות והבינלאומיות מדווחות על פגיעה נרחבת בתעבורה הימית ועל שינויים במערכי הביטחון שלה.",
   "fronts": [
    {
     "name": "המפרץ ומרחב ימי (הורמוז והים האדום)",
     "status": "פעיל ומוסדר תחת מצור ימי ותקיפות מטענים"
    },
    {
     "name": "החזית מול סעודיה והחות'ים",
     "status": "הסלמה בתקיפות טילים וכטב\"מים לעבר שטחי סעודיה"
    },
    {
     "name": "החזית הכלכלית-פנימית באיראן",
     "status": "לחץ כבד, קריסת מטבע ושביתות נהגים"
    }
   ],
   "events": [
    {
     "id": "IRAN-12040040-01",
     "title": "פיצוץ מיכלית נפט במצר הורמוז",
     "summary": "משמרות המהפכה של איראן דיווחו שמיכלית נפט נפגעה ממוש ימי במצר הורמוז ועלתה באש במהלך יציאה חשאיות.",
     "axis": "איראן מול המערב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T10:02:30+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T10:02:30+00:00",
     "last_update_at": "2026-12-04T00:00:00+00:00",
     "what_is_not_verified": "נסיבות פגיעת המיכלית והאחריות המלאה אינן מאומתות מלבד הודעת משמרות המהפכה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_8f706ddbf434891d",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/4/iran-war-live-tehran-claims-more-tankers-hitting-sea-mines-in-hormuz?traffic_source=rss",
       "published_at": "2026-12-04T00:00:00+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_9531b7600a5a0af0",
       "url": "https://en.irna.ir/news/86339537/IRGC-Navy-Tanker-suffers-explosion-after-hitting-sea-mine-in",
       "published_at": "2026-12-03T10:02:30+00:00"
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
     "id": "IRAN-12040040-02",
     "title": "פגיעת טיל וחלקיו בריאד",
     "summary": "טיל ששוגר על ידי החות'ים מתימן יורט ושאריות ממנו פגעו במגדל משרדים במרכז ריאד וגרמו לפצועים.",
     "axis": "תימן-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T04:22:31+00:00",
     "last_update_at": "2026-12-03T22:39:23+00:00",
     "what_is_not_verified": "היקף הנזק המלא והאחריות לכלל התקיפות בסעודיה אינם מאומתים באופן עצמאי לחלוטין.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261203-houthi-rebels-strike-central-riyadh-for-first-time-in-years-long-war",
       "published_at": "2026-12-03T22:39:23+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/why-was-syrias-navy-chief-saudi-arabia-and-what-does-death-mean-yemen-war",
       "published_at": "2026-12-03T21:07:23+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/evening-update-35",
       "published_at": "2026-12-03T17:08:44+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/03/four-injured-shrapnel-riyadh-office-tower-saudi-houthi-missile",
       "published_at": "2026-12-03T04:22:31+00:00"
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
     "id": "IRAN-12040040-03",
     "title": "מפקד חיל הים הסורי נהרג בסעודיה",
     "summary": "מפקד חיל הים של סוריה וקצינים נוספים נהרגו באירוע בסעודיה, כאשר סוריה וסעודיה הגדירו זאת כתאונת אימונים והחות'ים טענו לאחריות לתקיפה.",
     "axis": "תימן-סעודיה-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T21:07:23+00:00",
     "last_update_at": "2026-12-03T21:07:23+00:00",
     "what_is_not_verified": "האם מדובר בתאונת אימונים או בפגיעת טיל חות'ית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/why-was-syrias-navy-chief-saudi-arabia-and-what-does-death-mean-yemen-war",
       "published_at": "2026-12-03T21:07:23+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'זאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      }
     ]
    },
    {
     "id": "IRAN-12040040-04",
     "title": "עצירת והפניית ספינות מסחר על ידי ארה\"ב במסגרת המצור",
     "summary": "פיקוד המרכז של ארה\"ב דיווח כי כוחותיו הסבו והפנייו 163 כלי שיט מסחריים במסגרת אכיפת המצור הימי על איראן.",
     "axis": "איראן מול ארה\"ב",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T19:08:35+00:00",
     "last_update_at": "2026-12-03T19:08:35+00:00",
     "what_is_not_verified": "נתוני ההשפעה המדויקים על הכלכלות האזוריות מעבר לדיווח האמריקאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_dfc949fd3fcc5455",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/centcom-says-163-vessels-redirected-under-iran-blockade",
       "published_at": "2026-12-03T19:08:35+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12040040-05",
     "title": "השבתת נמלים ומצוקה כלכלית באיראן עקב לחץ חיצוני",
     "summary": "נתונים ודיווחים רשמיים מצביעים על צניחה חדה בייצוא הנפט, קריסת המטבע המקומי ושיבושים חמורים בסחר הימי באיראן כתוצאה מפעולות המצור.",
     "axis": "איראן מול ארה\"ב",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T17:13:56+00:00",
     "last_update_at": "2026-12-03T19:18:43+00:00",
     "what_is_not_verified": "הנתונים המדויקים על היקפי הפגיעה בכלל המגזרים אינם ניתנים לאימות עצמאי מלא.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134703",
       "published_at": "2026-12-03T19:18:43+00:00"
      },
      {
       "source_id": "src_fdd",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.fdd.org/analysis/policy-briefs/irans-economic-rot-runs-deeper-than-the-rials-collapse/",
       "published_at": "2026-12-03T17:13:56+00:00"
      }
     ],
     "places": [
      {
       "name": "טהרן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    }
   ],
   "not_verified": [
    "{'string': 'טענות עיתון הניו יורק טיימס על השמדת סוללת פטריוט בבחריין ואובדן כטב\"מים אמריקאיים המוכחשים על ידי הפנטגון.'}",
    "{'string': \"האם מותו של מפקד חיל הים הסורי בסעודיה נגרם מתאונת אימונים או מתקיפה חות'ית.\"}"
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
     "value": 3.2668,
     "unit": "ILS",
     "change_pct": 0.07,
     "source_id": "src_ecb",
     "as_of": "2026-12-03T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "שמירה על בטחון מצר הורמוז ושבירת המצור",
      "חיזוק האחדות האסלאמית ושת\"פ אזורי"
     ],
     "inferred": [
      "המשך הפעלת שלוחות אזוריות כדי לאתגר את בנות הברית של ארה\"ב",
      "הסתרת פגיעות פנימיות והתמודדות עם קריסת הכלכלה והמטבע"
     ],
     "forecast": [
      "הגברת פעילות חשאיות ומוקשים ימיים במפרץ",
      "ניסיון לעקוף את הסנקציות באמצעות קשרים עם מדינות נוספות"
     ]
    },
    {
     "actor": "ארה\"ב",
     "declared": [
      "אכיפת מצור ימי הדוק למניעת סחר איראני",
      "בידוד כלכלי של משטר איראן"
     ],
     "inferred": [
      "יצירת לחץ פנימי באיראן שיוביל לקריסת המשטר או לשינוי התנהגותו ללא פתיחה במלחמה כוללת מיידית",
      "הגנה על נתיבי השיט המסחריים במזרח התיכון"
     ],
     "forecast": [
      "המשך מבצעי אכיפה ימית ולחץ פיננסי",
      "התמודדות עם לחצים פוליטיים פנימיים בקונגרס להפסקת חלק מהפעולות ההתקפיות"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "שמירה על מוכנות צבאית בזירות השונות ובניית מסדרונות סחר חלופיים עוקפי הורמוז"
     ],
     "inferred": [
      "היערכות להתרחבות האיומים מצד שלוחיות איראן והחזיתות השונות",
      "מעקב אחר התבססות גורמים בסוריה ובלבנון"
     ],
     "forecast": [
      "המשך תרגילים צבאיים רחבי היקף בשיתוף כוחות בינלאומיים",
      "קידום נתיבי סחר יבשתיים וימיים חלופיים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/4/iran-war-live-tehran-claims-more-tankers-hitting-sea-mines-in-hormuz?traffic_source=rss",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    },
    {
     "source_id": "src_fdd",
     "url": "https://www.fdd.org/analysis/policy-briefs/irans-economic-rot-runs-deeper-than-the-rials-collapse/",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261203-houthi-rebels-strike-central-riyadh-for-first-time-in-years-long-war",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/03/four-injured-shrapnel-riyadh-office-tower-saudi-houthi-missile",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86339537/IRGC-Navy-Tanker-suffers-explosion-after-hitting-sea-mine-in",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/centcom-says-163-vessels-redirected-under-iran-blockade",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134703",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-02T21:58:28+00:00",
  "changes": {
   "IRAN-12040040-01": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "פגיעה במכליות נפט ממוקשים ימיים במצר הורמוז",
    "score": 1.0
   },
   "IRAN-12040040-02": {
    "kind": "new"
   },
   "IRAN-12040040-03": {
    "kind": "new"
   },
   "IRAN-12040040-04": {
    "kind": "new"
   },
   "IRAN-12040040-05": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-04T0043__ukraine-202612040043.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-04T00:43:14+00:00",
   "window": {
    "from": "2026-12-03T00:43:14+00:00",
    "to": "2026-12-04T00:43:14+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "ukraine-202612040043"
   },
   "summary": "הלחימה באוקראינה מתאפיינת בגל מתמשך של תקיפות אוויריות נרחבות וקטלניות מצד רוסיה על תשתיות ומטרות בקייב ובמחוזות נוספים, לצד חילופי האשמה ודיונים דיפלומטיים אינטנסיביים בין המעצמות בנוגע לסיכויי השלום ואספקת אמצעי לחימה. במקביל, נמשכים המאמצים לאספקת ציוד צבאי מתקדם לאוקראינה ולחיזוק שיתופי הפעולה הביטחוניים מול בעלות בריתה המערביות.",
   "fronts": [
    {
     "name": "חזית המרכז והצפון",
     "status": "פעילה מאוד, כולל תקיפות אוויריות רציפות על קייב והסביבה"
    },
    {
     "name": "חזית המזרח",
     "status": "פעילה, כולל הפגזות באזור דונצק"
    },
    {
     "name": "חזית הדרום",
     "status": "פעילה, כולל עימותים במחוזות חרסון וזפוריז'יה"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12040043-01",
     "title": "השבת ילדים ומתבגרים לשטח השליטה האוקראיני",
     "summary": "הובאו שנים עשר ילדים ומתבגרים מהשטחים שנמצאים תחת כיסוי זמני דרך מעבר גבול.",
     "axis": "הומניטרי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T23:40:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T23:40:00+00:00",
     "last_update_at": "2026-12-03T23:40:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_b1d7939f96cf7cb2",
       "url": "https://www.ukrinform.net/rubric-society/4191263-another-12-children-returned-from-temporarily-occupied-territories.html",
       "published_at": "2026-12-03T23:40:00+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז וולין, אוקראינה",
       "lat": 50.3553,
       "lon": 30.5187
      }
     ]
    },
    {
     "id": "UKRAINE-12040043-02",
     "title": "איומי הקרמלין בנוגע לפעולות סימטריות נגד פולין",
     "summary": "דובר הקרמלין הגיב על הצעות מצד פולין ליירט טילים רוסיים.",
     "axis": "דיפלומטי-אסטרטגי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T23:39:09+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T23:39:09+00:00",
     "last_update_at": "2026-12-03T23:39:09+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_1a3c736d54b796ba",
       "url": "https://kyivindependent.com/kremlin-threatens-symmetrical-actions-if-poland-shoots-down-russian-missiles-over-ukraine/",
       "published_at": "2026-12-03T23:39:09+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-03",
     "title": "הפגזות בדונצק",
     "summary": "כוחות קייב הפגיזו את דונצק עשרות פעמים בימים האחרונים וגרמו לנזק.",
     "axis": "חזית המזרח",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T22:40:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T22:40:00+00:00",
     "last_update_at": "2026-12-03T22:40:00+00:00",
     "what_is_not_verified": "הטענות על היקף הנזק והפגיעות אינן מאומתות ממקור בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_7c20c89750a849c6",
       "url": "https://tass.com/politics/2229325",
       "published_at": "2026-12-03T22:40:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-04",
     "title": "מתקפות אוויריות נרחבות על קייב",
     "summary": "כוחות רוסיים תקפו את קייב במשך ימים רצופים, וגרמו לנפגעים ולנזק למרכז קניות, מבנים ומוסדות תרבות ודיפלומטיה.",
     "axis": "חזית הצפון-מרכז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T15:55:37+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T15:55:37+00:00",
     "last_update_at": "2026-12-03T22:21:29+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק והיקף הנזק המלא אינם מאומתים באופן עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_2b8567460544a613",
       "url": "https://www.bbc.co.uk/news/articles/ck879rx3ywxxo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-03T22:21:29+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_3119474dc948056b",
       "url": "https://meduza.io/en/feature/2026/12/04/russia-strikes-kyiv-in-daylight-for-a-third-straight-day-hitting-a-mall-the-national-opera-a-library-and-the-german-embassy",
       "published_at": "2026-12-03T22:07:59+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_33e7d5837dd30483",
       "url": "https://www.theguardian.com/world/2026/dec/03/russia-strikes-shopping-centre-attacks-kyiv-ukraine",
       "published_at": "2026-12-03T19:15:52+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_321a41bdaff5f5cc",
       "url": "https://www.theguardian.com/world/video/2026/dec/03/cctv-shows-the-moment-russia-strikes-shopping-centre-in-ukraine-video",
       "published_at": "2026-12-03T15:55:37+00:00"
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
     "id": "UKRAINE-12040043-05",
     "title": "גרמניה מתחייבת להאיץ אספקת טילי הגנה",
     "summary": "שר ההגנה הגרמני הודיע על הגברת תמיכה ואספקה מהירה של טילי הגנה אווירית.",
     "axis": "סיוע צבאי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T21:43:13+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T21:43:13+00:00",
     "last_update_at": "2026-12-03T22:19:18+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_8d54c9f0ff5d85bf",
       "url": "https://kyivindependent.com/germany-to-expedite-missile-deliveries-to-ukraine-after-russian-drones-damage-embassy/",
       "published_at": "2026-12-03T22:19:18+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "fh_2b33a3f411db8491",
       "url": "https://tass.com/world/2229317",
       "published_at": "2026-12-03T21:43:13+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-06",
     "title": "הדיפת מתקפת כטב\"מים בחרסון",
     "summary": "כוחות רוסיים הדפו מתקפת כטב\"מים גדולה במחוז חרסון, שהובילה לשיבושים באספקת החשמל.",
     "axis": "חזית הדרום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T22:08:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T22:08:00+00:00",
     "last_update_at": "2026-12-03T22:08:00+00:00",
     "what_is_not_verified": "היקף המתקפה המדויק מדווח על ידי הרשויות הרוסיות ואינו מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_4f5efa6955a793b2",
       "url": "https://tass.com/politics/2229321",
       "published_at": "2026-12-03T22:08:00+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז חרסון, אוקראינה",
       "lat": 46.6375,
       "lon": 32.6144
      }
     ]
    },
    {
     "id": "UKRAINE-12040043-07",
     "title": "דיונים בדרג גבוה על עמדת רוסיה במשא ומתן",
     "summary": "מזכיר המדינה האמריקני הביע ספקות בפני בכירי נאט\"ו לגבי רצינותו של פוטין לסיים את המלחמה.",
     "axis": "דיפלומטי-אסטרטגי",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T23:41:16+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T23:41:16+00:00",
     "last_update_at": "2026-12-03T21:47:10+00:00",
     "what_is_not_verified": "תוכנם המלא של הדיונים הסגורים מבוסס על דיווחים עיתונאיים.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_6fa7cc08b2753f61",
       "url": "https://meduza.io/en/news/2026/12/04/u-s-secretary-of-state-rubio-privately-told-nato-allies-he-doubts-putin-wants-to-end-the-war-wsj-reports",
       "published_at": "2026-12-03T21:47:10+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_6fa7cc08b2753f61",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065914/",
       "published_at": "2026-12-03T19:02:00+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_6fa7cc08b2753f61",
       "url": "https://www.bbc.co.uk/news/articles/cqe85n2mmkg3o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-02T23:41:16+00:00"
      }
     ],
     "places": [
      {
       "name": "בריסל, בלגיה",
       "lat": 50.8467,
       "lon": 4.3525
      }
     ]
    },
    {
     "id": "UKRAINE-12040043-08",
     "title": "פגיעה במרכז רפואי מדעי לאומי בקייב",
     "summary": "הספרייה הרפואית הלאומית המדעית של אוקראינה נפגעה כתוצאה מתקיפה רוסית.",
     "axis": "חזית הצפון-מרכז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T21:28:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T21:28:00+00:00",
     "last_update_at": "2026-12-03T21:28:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_f4aa1f7ad051056c",
       "url": "https://www.ukrinform.net/rubric-ato/4191242-national-medical-library-in-kyiv-damaged-in-russian-attack.html",
       "published_at": "2026-12-03T21:28:00+00:00"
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
     "id": "UKRAINE-12040043-09",
     "title": "פסילת מגעים דיפלומטיים מצד רוסיה עקב תמליל מזויף",
     "summary": "שר החוץ הרוסי דחה אפשרות למשא ומתן עם מנהיגים מסוימים עקב פרסום מסמך מזויף.",
     "axis": "דיפלומטי-אסטרטגי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T20:00:46+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T20:00:46+00:00",
     "last_update_at": "2026-12-03T21:23:46+00:00",
     "what_is_not_verified": "אותנטיות המסמך שהופץ נדחתה על ידי בריטניה וצרפת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_5b9481f2b257d9e7",
       "url": "https://meduza.io/en/news/2026/12/04/russian-foreign-minister-ruled-out-talks-with-macron-and-burnham-citing-a-fake-transcript-of-the-two-plotting-to-blockade-kaliningrad-and-crimea",
       "published_at": "2026-12-03T21:23:46+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_ba989a4127844f18",
       "url": "https://www.theguardian.com/world/2026/dec/03/russia-transcript-uk-france-ukraine",
       "published_at": "2026-12-03T20:00:46+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-10",
     "title": "הרוגים בתקיפות זפוריז'יה",
     "summary": "אדם נהרג כתוצאה מתקיפה רוסית בכפר בילנקֶה במחוז זפוריז'יה.",
     "axis": "חזית הדרום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T19:24:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T19:24:00+00:00",
     "last_update_at": "2026-12-03T21:01:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_edacd7b8086944da",
       "url": "https://www.ukrinform.net/rubric-ato/4191512-russian-strike-kills-man-in-zaporizhzhia-regions-bilenke.html",
       "published_at": "2026-12-03T21:01:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_f6867f00893b8c0e",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065916/",
       "published_at": "2026-12-03T19:24:00+00:00"
      }
     ],
     "places": [
      {
       "name": "בילנקֶה, אוקראינה",
       "lat": 48.7592,
       "lon": 37.6178
      }
     ]
    },
    {
     "id": "UKRAINE-12040043-11",
     "title": "איום רוסי על ספינות מסחר המובילות נשק",
     "summary": "נציג רוסיה באו\"ם הצהיר כי אוניות מסחר המובילות נשק לקייב עלולות להוות מטרות צבאיות.",
     "axis": "זירת הים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T20:24:20+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T20:24:20+00:00",
     "last_update_at": "2026-12-03T20:24:20+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_0239b697bc02414f",
       "url": "https://tass.com/politics/2229295",
       "published_at": "2026-12-03T20:24:20+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-12",
     "title": "אישור לשימוש צבאי ברובוט קרקעי אוקראיני",
     "summary": "הרובוט הקרקעי הכבד LOKO אושר רשמית לשימוש ואספקה לכוחות הביטחון של אוקראינה.",
     "axis": "טכנולוגיה צבאית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T18:44:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T18:44:00+00:00",
     "last_update_at": "2026-12-03T18:44:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_4c892d91529f137e",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065911/",
       "published_at": "2026-12-03T18:44:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-13",
     "title": "המתנה לאישור פנטגון להעברת טילי יירוט",
     "summary": "נשיא אוקראינה הצהיר כי ארצו ממתינה לחתימת הפנטגון על העברת טילי יירוט נגד טילים בחימוש.",
     "axis": "סיוע צבאי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T17:53:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T17:53:00+00:00",
     "last_update_at": "2026-12-03T17:53:00+00:00",
     "what_is_not_verified": "סיבת העיכוב בפועל אינה מאומתת ממקור אמריקני רשמי בטקסט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_2d6b3dd711091660",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065903/",
       "published_at": "2026-12-03T17:53:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-14",
     "title": "זימון שגריר רוסיה בגרמניה בעקבות פגיעה סמוך לשגרירות",
     "summary": "גרמניה זימנה את שגריר רוסיה ומחתה על פגיעת טיל בקרבת הנציגות הדיפלומטית בקייב.",
     "axis": "דיפלומטי-אסטרטגי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T13:36:19+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T13:36:19+00:00",
     "last_update_at": "2026-12-03T13:36:19+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_german_ministry_of_foreign_affairs",
       "url": "https://t.me/alexmehacarmel/50120",
       "published_at": "2026-12-03T13:36:19+00:00"
      }
     ],
     "places": [
      {
       "name": "ברלין, גרמניה",
       "lat": 52.5174,
       "lon": 13.3951
      }
     ]
    }
   ],
   "not_verified": [
    "{'detail': 'טענות רוסיות על היקף הנזק והפגיעות בדונצק ובחרסון'}",
    "{'detail': 'אותנטיות התמליל המדיני המזויף בין צרפת לבריטניה'}"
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
     "value": 1.0827,
     "unit": "USD",
     "change_pct": -0.27,
     "source_id": "src_ecb",
     "as_of": "2026-12-03T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "הגנה על האינטרסים הלאומיים ומניעת פעולות עוינות מצד נאט\"ו"
     ],
     "inferred": [
      "שחיקת התשתיות האזרחיות והצבאיות של אוקראינה באמצעות מתקפות אוויריות מסיביות",
      "המשך לחץ צבאי למרות דיווחים על מגעים דיפלומטיים"
     ],
     "forecast": [
      "המשך תקיפות אוויריות נרחבות על ערים מרכזיות באוקראינה",
      "החרפת האיומים הדיפלומטיים נגד מדינות מערביות המסייעות לאוקראינה"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "השגת אספקת נשק מהירה וטילי הגנה אווירית מבעלות בריתה",
      "הגנה על האוכלוסייה והחזרת ילדים שפונו או הועברו בכוח"
     ],
     "inferred": [
      "חיזוק יכולות הייצור והשימוש בטכנולוגיות בלתי מאוישות בשדה הקרב",
      "הגברת הלחץ הבינלאומי להעברת סיוע צבאי דחוף"
     ],
     "forecast": [
      "המשך מאמצי יירוט התקיפות והתאמת קווי ההגנה האווירית",
      "הידוק שיתוף הפעולה הצבאי והטכנולוגי עם גורמים במערב"
     ]
    },
    {
     "actor": "ארצות הברית ובנות בריתה במערב",
     "declared": [
      "בחינת אפיקים דיפלומטיים להשגת הסדר עתידי"
     ],
     "inferred": [
      "קיימת מחלוקת פנימית או ספקות עמוקים לגבי רצינות כוונותיו של פוטין לשלום",
      "המשך אספקת חומרי לחימה והיערכות לתיאום עמדות מדיניות"
     ],
     "forecast": [
      "קיום פגישות רמי דרג נוספות לתיאום האסטרטגיה מול רוסיה ואוקראינה",
      "לחץ מתמשך סביב אישורי משלוחי הגנה אווירית"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cqe85n2mmkg3o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/03/russia-transcript-uk-france-ukraine",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/germany-to-expedite-missile-deliveries-to-ukraine-after-russian-drones-damage-embassy/",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/04/russian-foreign-minister-ruled-out-talks-with-macron-and-burnham-citing-a-fake-transcript-of-the-two-plotting-to-blockade-kaliningrad-and-crimea",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065903/",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2229295",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50120",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4191512-russian-strike-kills-man-in-zaporizhzhia-regions-bilenke.html",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-03T11:55:33+00:00",
  "changes": {
   "UKRAINE-12040043-01": {
    "kind": "new"
   },
   "UKRAINE-12040043-02": {
    "kind": "new"
   },
   "UKRAINE-12040043-03": {
    "kind": "new"
   },
   "UKRAINE-12040043-04": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "מתקפות כטב\"מים וטילים רוסיות בקייב",
    "score": 0.817
   },
   "UKRAINE-12040043-05": {
    "kind": "new"
   },
   "UKRAINE-12040043-06": {
    "kind": "new"
   },
   "UKRAINE-12040043-07": {
    "kind": "new"
   },
   "UKRAINE-12040043-08": {
    "kind": "new"
   },
   "UKRAINE-12040043-09": {
    "kind": "new"
   },
   "UKRAINE-12040043-10": {
    "kind": "new"
   },
   "UKRAINE-12040043-11": {
    "kind": "new"
   },
   "UKRAINE-12040043-12": {
    "kind": "new"
   },
   "UKRAINE-12040043-13": {
    "kind": "new"
   },
   "UKRAINE-12040043-14": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-03T1250__north-202612031250.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-03T12:50:41+00:00",
   "window": {
    "from": "2026-12-02T12:50:41+00:00",
    "to": "2026-12-03T12:50:41+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612031250"
   },
   "summary": "הזירה הצפונית מתאפיינת במתיחות פנים-לבנונית סביב הניסיונות של ממשלת לבנון להעמיד לדין פעילים של חיזבאללה בגין החזקת חומרי נפץ, המלווה בעימותים של תומכי הארגון עם צבא לבנון לצד חילופי אש בגבול ישראל-לבנון. במקביל, מתקיימת התקרבות דיפלומטית בין סוריה לטורקיה עם פתיחת השגרירות הסורית באנקרה, והעמקת קשרים צבאיים בין דמשק לריאד.",
   "fronts": [
    {
     "name": "חזית לבנון-ישראל",
     "status": "פעילה"
    },
    {
     "name": "הזירה הפנים-לבנונית",
     "status": "מתוחה ומתעמתת"
    },
    {
     "name": "ציר סוריה-טורקיה",
     "status": "מתחמם דיפלומטית"
    }
   ],
   "events": [
    {
     "id": "NORTH-12031250-01",
     "title": "עימותים והפגנות בביירות סביב תיק חומרי הנפץ של חיזבאללה",
     "summary": "החלטת ממשלת לבנון להעביר את תיק משאית הנפץ של חיזבאללה לבית המשפט העליון הובילה להפגנות, חסימות כבישים ועימותים בין תומכי חיזבאללה לכוחות צבא לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T21:46:33+00:00",
     "last_update_at": "2026-12-03T12:09:07+00:00",
     "what_is_not_verified": "מספר נפגעים מדויק אינו מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_mee_correspondent",
       "url": "https://www.middleeasteye.net/news/hezbollah-draws-red-line-lebanon-pushes-ahead-explosive-case",
       "published_at": "2026-12-03T12:09:07+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_mee_correspondent",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21989477",
       "published_at": "2026-12-03T10:53:13+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_mee_correspondent",
       "url": "https://www.newarab.com/news/tit-tat-strikes-between-saudi-arabia-and-yemens-houthis",
       "published_at": "2026-12-03T07:39:14+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_mee_correspondent",
       "url": "https://t.me/lelotsenzura/95199",
       "published_at": "2026-12-02T22:54:20+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_mee_correspondent",
       "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-supporters-protest-beirut-second-evening",
       "published_at": "2026-12-02T21:46:33+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "בעבּדא, לבנון",
       "lat": 33.8336,
       "lon": 35.5446
      }
     ]
    },
    {
     "id": "NORTH-12031250-02",
     "title": "תקיפות והפגזות של כוחות צבא ישראל בדרום לבנון",
     "summary": "כוחות צבא ישראל ביצעו ירי ארטילרי, אש מקלעים ותנועת כלי רכב צבאיים במספר מרחבים בדרום לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T09:57:34+00:00",
     "last_update_at": "2026-12-03T09:57:34+00:00",
     "what_is_not_verified": "היקף הנזק המלא אינו מפורט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_al_manar_correspondents",
       "url": "https://english.almanar.com.lb/article/158397/",
       "published_at": "2026-12-03T09:57:34+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום לבנון",
       "lat": 33.2481,
       "lon": 35.5119
      }
     ]
    },
    {
     "id": "NORTH-12031250-03",
     "title": "פתיחת שגרירות סוריה באנקרה",
     "summary": "סוריה פתחה מחדש את שגרירותה בבירת טורקיה לאחר הפסקה של כמעט 15 שנים.",
     "axis": "טורקיה-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T18:29:00+00:00",
     "last_update_at": "2026-12-03T06:00:36+00:00",
     "what_is_not_verified": "אינו מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "fh_6305d47f3d1f0869",
       "url": "https://english.enabbaladi.net/archives/2026/12/syria-reopens-embassy-in-ankara-after-15-years/",
       "published_at": "2026-12-03T06:00:36+00:00"
      },
      {
       "source_id": "src_dailysabah",
       "source_root_id": "fh_6305d47f3d1f0869",
       "url": "https://www.dailysabah.com/politics/diplomacy/syria-reopens-embassy-in-turkiye-after-14-year-diplomatic-hiatus",
       "published_at": "2026-12-02T18:29:00+00:00"
      }
     ],
     "places": [
      {
       "name": "אנקרה, טורקיה",
       "lat": 39.9208,
       "lon": 32.854
      }
     ]
    },
    {
     "id": "NORTH-12031250-04",
     "title": "תאונת אימונים בבסיס ימי בסעודיה בה מעורבים קצינים סורים",
     "summary": "משרד ההגנה הסורי דיווח כי קצינים סורים נהרגו ונפצעו בתאונה במהלך אימון בבסיס ימי בסעודיה.",
     "axis": "סוריה-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T03:53:58+00:00",
     "last_update_at": "2026-12-03T11:22:59+00:00",
     "what_is_not_verified": "דיווחים זרים טענו שמדובר בפגיעת טילים ולא בתאונה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_dffc5801eff0e5be",
       "url": "https://www.aa.com.tr/en/world/several-syrian-military-officers-killed-others-injured-in-accidental-error-during-training-in-saudi-arabia/4146616",
       "published_at": "2026-12-03T11:22:59+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_dffc5801eff0e5be",
       "url": "https://www.newarab.com/news/several-syrian-officers-killed-military-exercise-saudi",
       "published_at": "2026-12-03T11:10:47+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "fh_2c08867f7ae95e16",
       "url": "https://www.lbcgroup.tv/news/middleeastnews/970841/several-syrian-officers-killed-in-military-exercise-in-saudi-arabia-sy/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970841",
       "published_at": "2026-12-03T08:44:23+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "fh_dffc5801eff0e5be",
       "url": "https://www.france24.com/en/middle-east/20261203-live-saudi-arabia-and-houthi-rebels-accuse-each-other-of-missile-strikes",
       "published_at": "2026-12-03T03:53:58+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "האם הקצינים הסורים בסעודיה נהרגו בתאונת אימונים או מפגיעה חיצונית",
    "היקף הנזק המדויק מחילופי האש בדרום לבנון",
    "מספר הנפגעים המדויק בעימותים בביירות"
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
     "value": 3.2645,
     "unit": "ILS",
     "change_pct": 0.65,
     "source_id": "src_ecb",
     "as_of": "2026-12-02T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חיזבאללה",
     "declared": [
      "החזקת אמצעי לחימה לצורך התנגדות לישראל"
     ],
     "inferred": [
      "שימור מעמדו הצבאי והפוליטי בלבנון ומניעת צעדים משפטיים ושלטוניים נגדו"
     ],
     "forecast": [
      "המשך הפעלת לחץ רחוב והתנגדות למוסדות המדינה הלבנונית"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "אכיפת החוק והעברת תיקי חומרי נפץ למערכת המשפט"
     ],
     "inferred": [
      "ניסיון להפגין ריבונות ולרסן את כוחו של חיזבאללה בגיבוי חיצוני"
     ],
     "forecast": [
      "המשך עימות מול חיזבאללה סביב צעדי אכיפה"
     ]
    },
    {
     "actor": "סוריה",
     "declared": [
      "שיקום קשרים דיפלומטיים ושיתוף פעולה אזורי"
     ],
     "inferred": [
      "חיזוק לגיטימציה אזורית מול טורקיה ומדינות המפרץ לאחר חילופי השלטון"
     ],
     "forecast": [
      "העמקת הקשרים הדיפלומטיים והצבאיים עם טורקיה וסעודיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/158397/",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-supporters-protest-beirut-second-evening",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/world/several-syrian-military-officers-killed-others-injured-in-accidental-error-during-training-in-saudi-arabia/4146616",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_dailysabah",
     "url": "https://www.dailysabah.com/politics/diplomacy/syria-reopens-embassy-in-turkiye-after-14-year-diplomatic-hiatus",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/syria-reopens-embassy-in-ankara-after-15-years/",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261203-live-saudi-arabia-and-houthi-rebels-accuse-each-other-of-missile-strikes",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21989477",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/middleeastnews/970841/several-syrian-officers-killed-in-military-exercise-in-saudi-arabia-sy/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970841",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/news/hezbollah-draws-red-line-lebanon-pushes-ahead-explosive-case",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/several-syrian-officers-killed-military-exercise-saudi",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95199",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-02T19:04:04+00:00",
  "changes": {
   "NORTH-12031250-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "התפרעויות וחסימות כבישים של תומכי חיזבאללה בביירות",
    "score": 0.817
   },
   "NORTH-12031250-02": {
    "kind": "possible",
    "prev": "ירי ארטילרי ישראלי בדרום לבנון",
    "score": 0.467
   },
   "NORTH-12031250-03": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "פתיחת שגרירות סוריה בטורקיה",
    "score": 1.0
   },
   "NORTH-12031250-04": {
    "kind": "new"
   }
  }
 }
};
