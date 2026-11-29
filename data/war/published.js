/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-11-29T0049__yemen-202611290049.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-11-29T00:49:42+00:00",
   "window": {
    "from": "2026-11-28T00:49:42+00:00",
    "to": "2026-11-29T00:49:42+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202611290049"
   },
   "summary": "הלחימה בין הקואליציה בהובלת סעודיה לבין תנועת החות'ים החריפה עם מטחי טילים בליסטיים וטילי שיוט שכוונו לעבר ריאד, המחוז המזרחי ומתקני אנרגיה בדרום סעודיה. במקביל, הקואליציה ביצעה גל תקיפות אוויריות נרחב על מטרות חות'יות בצנעא ובמחוזות שונים בתימן, לצד המשך לחימה קרקעית והפגזות בתעז. בגזרה הימית התרחש אירוע השתלטות פיראטית חולף מדרום לתימן, בעוד המצב ההומניטרי בצפון המדינה ממשיך להידרדר לשפל חמור.",
   "fronts": [
    {
     "name": "חזית תימן - סעודיה (עומק סעודיה וגבול דרומי)",
     "status": "הסלמה חדה בירי טילים בליסטיים וטילי שיוט לעבר ערים ותשתיות, מול פעילות יירוט אינטנסיבית של מערכות ההגנה הסעודיות"
    },
    {
     "name": "חזית פנים תימן (צנעא, סעדה ותעז)",
     "status": "תקיפות אוויריות נרחבות של הקואליציה על עמדות ומשגרים, במקביל לחילופי אש והפגזות באזורי מגורים"
    },
    {
     "name": "הזירה הימית (מפרץ עדן ודרום הים האדום)",
     "status": "מתיחות ביטחונית ושיבושי שיט עקב אירועי פיראטיות חמושה סמוך לחופי דרום תימן"
    }
   ],
   "events": [
    {
     "id": "YEMEN-11290049-01",
     "title": "יירוט טיל בליסטי ששוגר לעבר ריאד",
     "summary": "מערכות ההגנה האווירית של הקואליציה בהובלת סעודיה יירטו והשמידו טיל בליסטי ששיגרו החות'ים לעבר הבירה ריאד, לאחר שהופעלה התרעה של ההגנה האזרחית.",
     "axis": "תימן - סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:26:15+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T00:26:15+00:00",
     "last_update_at": "2026-11-29T00:46:13+00:00",
     "what_is_not_verified": "אין אימות עצמאי להשמדת הטיל מעבר להודעת הקואליציה והתרעות ההגנה האזרחית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-ballistic-missile-fired-towards-riyadh",
       "published_at": "2026-11-29T00:46:13+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156678",
       "published_at": "2026-11-29T00:44:20+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-civil-defence-authorities-say-danger-passes-riyadh",
       "published_at": "2026-11-29T00:26:15+00:00"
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
     "id": "YEMEN-11290049-02",
     "title": "יירוט שני טילים בליסטיים מעל המחוז המזרחי והשמדת משגר בסעדה",
     "summary": "הקואליציה יירטה שני טילים בליסטיים ששוגרו לעבר המחוז המזרחי בסעודיה, ובהמשך השמידה פלטפורמת שיגור של החות'ים במחוז סעדה שבתימן.",
     "axis": "תימן - סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T12:27:47+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T12:27:47+00:00",
     "last_update_at": "2026-11-29T00:12:50+00:00",
     "what_is_not_verified": "השמדת כן השיגור בתימן מבוססת על דיווח דובר הקואליציה בלבד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/coalition-says-two-houthi-missiles-downed-over-eastern-province-yemen",
       "published_at": "2026-11-29T00:12:50+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156651",
       "published_at": "2026-11-28T12:27:47+00:00"
      }
     ],
     "places": [
      {
       "name": "סעדה, תימן",
       "lat": 16.9409,
       "lon": 43.763
      }
     ]
    },
    {
     "id": "YEMEN-11290049-03",
     "title": "טענות החות'ים לתקיפות נרחבות נגד תשתיות אנרגיה ושדות תעופה בסעודיה",
     "summary": "החות'ים הכריזו כי תקפו בטווח של 48 שעות את נמל התעופה הבינלאומי בריאד, את בית הזיקוק בג'אזאן ושתי תחנות כוח בדרום-מערב סעודיה.",
     "axis": "תימן - סעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T19:52:26+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T19:52:26+00:00",
     "last_update_at": "2026-11-29T00:26:15+00:00",
     "what_is_not_verified": "מידת הפגיעה בפועל בשדה התעופה ובתחנות הכוח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-civil-defence-authorities-say-danger-passes-riyadh",
       "published_at": "2026-11-29T00:26:15+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-arabia-intercepts-missiles-houthis-claim-attacks",
       "published_at": "2026-11-28T22:32:40+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-they-attacked-riyadh-airport-jazan-refinery-and-two-power",
       "published_at": "2026-11-28T19:52:26+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "ג'אזאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      }
     ]
    },
    {
     "id": "YEMEN-11290049-04",
     "title": "יירוט טיל בליסטי לעבר מתקני התפלה וכוח באל-שוקייק",
     "summary": "ההגנה האווירית הסעודית יירטה טיל בליסטי שכוון לעבר העיירה אל-שוקייק במחוז ג'אזאן, המשמשת מרכז למתקני התפלה וייצור חשמל, ללא נפגעים בנפש.",
     "axis": "תימן - סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T09:02:44+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T09:02:44+00:00",
     "last_update_at": "2026-11-28T22:32:40+00:00",
     "what_is_not_verified": "אין אימות עצמאי להיקף שברי היירוט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-arabia-intercepts-missiles-houthis-claim-attacks",
       "published_at": "2026-11-28T22:32:40+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156661",
       "published_at": "2026-11-28T15:12:46+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-ballistic-missile-fired-towards",
       "published_at": "2026-11-28T14:30:46+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156648",
       "published_at": "2026-11-28T09:40:18+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-attack-kills-two-msf-staff-gaza",
       "published_at": "2026-11-28T09:02:44+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-שוקייק, סעודיה",
       "lat": 17.7218,
       "lon": 42.026
      }
     ]
    },
    {
     "id": "YEMEN-11290049-05",
     "title": "מבצע תקיפות אוויריות נרחב של הקואליציה בתימן",
     "summary": "הקואליציה יצאה למבצע צבאי נגד יעדים חיוניים של החות'ים; דובר צבאי חות'י טען לביצוע 86 תקיפות אוויריות בתוך יממה בצנעא ובמחוזות נוספים שגרמו לנפגעים.",
     "axis": "פנים תימן / קואליציה - חות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T09:02:44+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T09:02:44+00:00",
     "last_update_at": "2026-11-28T22:32:40+00:00",
     "what_is_not_verified": "מספר התקיפות המדויק וזהות הנפגעים בצנעא ובמחוזות האחרים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-arabia-intercepts-missiles-houthis-claim-attacks",
       "published_at": "2026-11-28T22:32:40+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156674",
       "published_at": "2026-11-28T20:09:36+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-forces-carried-out-86-air-strikes-24-hours-houthis",
       "published_at": "2026-11-28T18:59:35+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-attack-kills-two-msf-staff-gaza",
       "published_at": "2026-11-28T09:02:44+00:00"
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
     "id": "YEMEN-11290049-06",
     "title": "חטיפת ספינת משא מסחרית בידי פיראטים סומלים ושחרורה מול חופי תימן",
     "summary": "חמושים סומלים שהגיעו מתימן השתלטו על ספינת המשא מרסה וירגו מדרום-מערב לבלחאף במפרץ עדן, אך מאוחר יותר עזבו את כלי השיט והצוות נותר בטוח.",
     "axis": "מפרץ עדן והים הערבי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T06:30:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T09:02:44+00:00",
     "last_update_at": "2026-11-28T15:12:48+00:00",
     "what_is_not_verified": "זהותם המלאה של החוטפים והנסיבות המדויקות של נטישת הספינה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/armed-individuals-exit-ship-off-yemen-with-crew-safe/",
       "published_at": "2026-11-28T15:12:48+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/somali-pirates-hijack-uae-ship-yemen-security-officials",
       "published_at": "2026-11-28T14:58:22+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/armed-group-boards-cargo-ship-yemen-and-takes-control-ukmto-says",
       "published_at": "2026-11-28T12:49:42+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-attack-kills-two-msf-staff-gaza",
       "published_at": "2026-11-28T09:02:44+00:00"
      }
     ],
     "places": [
      {
       "name": "בלחאף, תימן",
       "lat": 14.0044,
       "lon": 48.1763
      }
     ]
    },
    {
     "id": "YEMEN-11290049-07",
     "title": "פציעת אזרחים בהפגזות בתעז",
     "summary": "ארבעה אזרחים נפצעו בעקבות הפגזת אזורי מגורים בעיר תעז בידי כוחות החות'ים, במקביל לדיווחים על עשרות הפרות באזור.",
     "axis": "פנים תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T10:06:03+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T10:06:03+00:00",
     "last_update_at": "2026-11-28T21:18:49+00:00",
     "what_is_not_verified": "היקף הנפגעים ומספר ההפרות המדויק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156676",
       "published_at": "2026-11-28T21:18:49+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156649",
       "published_at": "2026-11-28T10:06:03+00:00"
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
     "id": "YEMEN-11290049-08",
     "title": "התרעה על החרפת משבר הרעב והמגבלות על סיוע בצפון תימן",
     "summary": "בכירי ארגוני סיוע בינלאומיים התריעו כי מיליוני אזרחים באזורי שליטת החות'ים סובלים מרעב קשה בעקבות הגבלות תנועה, מעצר עובדי או\"ם ומחסור תקציבי חמור.",
     "axis": "פנים תימן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T14:30:28+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T14:30:28+00:00",
     "last_update_at": "2026-11-28T17:31:25+00:00",
     "what_is_not_verified": "המספר הכולל המדויק של הנזקקים הסובלים מרעב קיצוני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/millions-starving-yemens-north-ngo-head-says",
       "published_at": "2026-11-28T17:31:25+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/millions-yemenis-north-being-starved-houthis-ngo",
       "published_at": "2026-11-28T15:46:10+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/millions-starving-yemens-north-ngo-head-tells-afp",
       "published_at": "2026-11-28T14:30:28+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    }
   ],
   "not_verified": [
    "טענת החות'ים לפגיעה ממשית בשדה התעופה הבינלאומי בריאד",
    "מספר התקיפות המדויק של מטוסי הקואליציה בצנעא (נטען 86 תקיפות)",
    "היקף הנפגעים האזרחיים כתוצאה מהתקיפות האוויריות בצנעא",
    "מידת הנזק המדויקת למתקני האנרגיה והתפלת המים באל-שוקייק ובג'אזאן",
    "המספר המדויק של נפגעים והפרות צבאיות בתעז במהלך 72 השעות שדווחו"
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
     "value": 3.3094,
     "unit": "ILS",
     "change_pct": -0.54,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים (אנצאר אללה)",
     "declared": [
      "פגיעה בנמלי תעופה, בתי זיקוק ותחנות כוח בתוך שטח סעודיה כמענה ללחימה",
      "המשך המערכה הצבאית נגד כוחות הקואליציה"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי ומורלי על סעודיה באמצעות איום על תשתיות לאומיות קריטיות",
      "שימור כוח ההרתעה והשליטה בשטח בצפון תימן למרות המצוקה האזרחית"
     ],
     "forecast": [
      "המשך ניסיונות שיגור של טילים וכלי טיס בלתי מאוישים לעבר יעדים בעומק סעודיה",
      "החרפת החיכוך המקומי בתימן והמשך פעולות דיכוי והגבלת ארגונים בינלאומיים"
     ]
    },
    {
     "actor": "הקואליציה בהובלת סעודיה וממשלת תימן",
     "declared": [
      "הגנה על שטח סעודיה, תושביה ותשתיותיה האזרחיות מפני תקיפות",
      "השמדת מקורות ויכולות צבאיות חיוניות של החות'ים כולל מערכי שיגור"
     ],
     "inferred": [
      "מניעת הישגים אסטרטגיים מהחות'ים ופגיעה ישירה במאגרי הנשק והפיקוד שלהם בצנעא ובסעדה",
      "הפחתת הנטל הכלכלי והביטחוני של חידוש האש על פרויקטים לאומיים"
     ],
     "forecast": [
      "הגברת קצב הסיכולים הממוקדים ותקיפות אוויריות נגד מתקני שיגור ומחסנים בתימן",
      "תגובות צבאיות תקיפות לכל ניסיון פגיעה בריכוזי אוכלוסין או במתקני אנרגיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/11/millions-starving-yemens-north-ngo-head-tells-afp",
     "accessed_at": "2026-11-29T00:49:42+00:00"
    },
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/armed-individuals-exit-ship-off-yemen-with-crew-safe/",
     "accessed_at": "2026-11-29T00:49:42+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/millions-yemenis-north-being-starved-houthis-ngo",
     "accessed_at": "2026-11-29T00:49:42+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/millions-starving-yemens-north-ngo-head-says",
     "accessed_at": "2026-11-29T00:49:42+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/156649",
     "accessed_at": "2026-11-29T00:49:42+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-28T08:26:38+00:00",
  "changes": {
   "YEMEN-11290049-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "יירוט כלי טיס בלתי מאויש ששוגר לעבר ריאד",
    "score": 1.0
   },
   "YEMEN-11290049-02": {
    "kind": "new"
   },
   "YEMEN-11290049-03": {
    "kind": "new"
   },
   "YEMEN-11290049-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "יירוט טיל שיוט חות'י ששוגר לעבר ריאד",
    "score": 0.65
   },
   "YEMEN-11290049-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות אוויריות של הקואליציה בצנעא ובמחוז אל-בידא",
    "score": 1.0
   },
   "YEMEN-11290049-06": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "השתלטות חמושים על אוניית משא סמוך לחופי תימן",
    "score": 0.65
   },
   "YEMEN-11290049-07": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "תקיפות והפגזות חות'יות באזור תעז",
    "score": 0.817
   },
   "YEMEN-11290049-08": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-11-29T0753__iran-202611290753.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-11-29T07:53:35+00:00",
   "window": {
    "from": "2026-11-28T07:53:35+00:00",
    "to": "2026-11-29T07:53:35+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "iran-202611290753"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל מתמקד בלחץ צבאי וכלכלי גובר הכולל מצור ימי אמריקני ותקריות כטב\"מים ומוקשים בנתיבי השיט. טהרן מתמודדת עם קריסה חסרת תקדים של ערך המטבע והחרפת המשבר הפנימי, לצד ניסיונות לחסום את צעדי עיראק להגבלת הברחות בגבולות. במקביל, ישראל וארצות הברית מהדקות את התיאום הביטחוני ומערכי ההגנה האווירית לקראת אפשרות להסלמה נוספת.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ הפרסי",
     "status": "מתיחות צבאית גבוהה עקב מצור ימי אמריקני, תקריות מוקשים ושיגורי טילי חוף-ים"
    },
    {
     "name": "הזירה הכלכלית-עיצומי המערב",
     "status": "לחץ כבד וצניחת הריאל לשפל חסר תקדים המובילים למשבר אספקה ואינפלציה חריפה"
    },
    {
     "name": "הגבול האיראני-עיראקי",
     "status": "מתיחות פוליטית סביב אכיפת מעברי גבול וסגירת נתיבי הברחת נפט בלחץ אמריקני"
    },
    {
     "name": "חזית המודיעין והכטב\"מים",
     "status": "יירוט כטב\"מים חשודים בקרבת בסיסים מערביים ושימוש בטכנולוגיות לווייניות לצרכים צבאיים"
    }
   ],
   "events": [
    {
     "id": "IRAN-11290753-01",
     "title": "פגיעת כטב\"ם בסירת דיג בדרום איראן",
     "summary": "כטב\"ם פגע בסירת דיג ועליה שלושה אנשים מול חופי סיריק במחוז הורמוזגאן. אדם אחד נעדר ושניים פונו לבית חולים; צבא איראן ייחס את התקיפה לארצות הברית.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T00:00:47+00:00",
     "last_update_at": "2026-11-29T07:53:08+00:00",
     "what_is_not_verified": "זהות משגר הכטב\"ם ומידת הדיוק של הטענה כי מדובר בכלי טיס אמריקני.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-684",
       "published_at": "2026-11-29T07:53:08+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86335318/One-missing-after-US-drone-strike-on-fishing-boat-in-southern",
       "published_at": "2026-11-29T06:36:35+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iranian-army-says-hostile-drone-strikes-fishing-boat-sirik-owner-missing",
       "published_at": "2026-11-29T05:59:51+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/11/29/iran-war-live-tanker-on-fire-in-hormuz-as-fighting-in-yemen-continues?traffic_source=rss",
       "published_at": "2026-11-29T00:00:47+00:00"
      }
     ],
     "places": [
      {
       "name": "סיריק, איראן",
       "lat": 26.5177,
       "lon": 57.1018
      }
     ]
    },
    {
     "id": "IRAN-11290753-02",
     "title": "פגיעת מוקש ימי במכלית נפט במצר הורמוז והפלת כטב\"ם",
     "summary": "צבא איראן טען כי מכלית נפט שחדרה לאזור אסור ממזרח למצר הורמוז עלתה באש עקב פגיעת מוקש ימי. כמו כן נטען כי הופל כטב\"ם ריגול עוין במרחב המצר.",
     "axis": "מצר הורמוז והמפרץ הפרסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T03:00:46+00:00",
     "last_update_at": "2026-11-29T07:53:08+00:00",
     "what_is_not_verified": "נסיבות פיצוץ המכלית, שיוך המוקש הימי וזהות כלי הטיס שלכאורה הופל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_press_tv",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-684",
       "published_at": "2026-11-29T07:53:08+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_press_tv",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-tanker-catches-fire-after-hitting-mine-enemy-drone-downed",
       "published_at": "2026-11-29T03:00:46+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11290753-03",
     "title": "דיווח על שימוש איראני במערכת סטארלינק נגד כוחות אמריקניים",
     "summary": "תחקיר עיתונאי בארצות הברית חשף כי גורמים איראניים עשו שימוש ברשת הלוויינים סטארלינק לצורך תקיפות נגד כוחות צבא ארצות הברית, דבר שעורר זעם בהנהלת החברה.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T21:19:20+00:00",
     "last_update_at": "2026-11-29T03:16:51+00:00",
     "what_is_not_verified": "היקף השימוש הצבאי בפועל ואופן השגת הגישה לטרמינלים על ידי איראן.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h1zbwwy1qe",
       "published_at": "2026-11-29T03:16:51+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-used-musks-starlink-system-attacks-us-forces-report-says",
       "published_at": "2026-11-29T01:22:26+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/iran-used-starlink-attacks-us-forces-washington-post-reports",
       "published_at": "2026-11-29T00:46:26+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/21952236",
       "published_at": "2026-11-28T21:19:20+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11290753-04",
     "title": "בלימת כטב\"מים בסמוך לבסיס חיל האוויר האמריקני בבריטניה",
     "summary": "הצבא האמריקני הדף כחצי תריסר כטב\"מים שהתקרבו לבסיס לייקנהית' בבריטניה, כאשר נבדק חשד למעורבות איראנית באירוע.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T06:46:25+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T06:46:25+00:00",
     "last_update_at": "2026-11-29T03:16:51+00:00",
     "what_is_not_verified": "שיוך הכטב\"מים לאיראן וסוג הציוד או החימוש שנשאו הכלים שלא אותרו.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h1zbwwy1qe",
       "published_at": "2026-11-29T03:16:51+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134380",
       "published_at": "2026-11-28T15:56:01+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/us-military-repelled-drones-uk-airbase-month-ft-reports",
       "published_at": "2026-11-28T06:46:25+00:00"
      }
     ],
     "places": [
      {
       "name": "רייף לייקנהית', בריטניה",
       "lat": 52.4042,
       "lon": 0.5566
      }
     ]
    },
    {
     "id": "IRAN-11290753-05",
     "title": "קריסת המטבע האיראני והחרפת המשבר הכלכלי",
     "summary": "שער הריאל האיראני צנח לשפל סביב 3 מיליון ריאל לדולר אמריקני, בצל עיצומים אמריקניים כבדים, מצור ימי ואינפלציה דוהרת של מוצרי יסוד.",
     "axis": "סנקציות וכלכלת איראן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T11:46:52+00:00",
     "last_update_at": "2026-11-29T04:55:02+00:00",
     "what_is_not_verified": "רמת היתרות האמיתית של מטבע חוץ שבידי הבנק המרכזי של איראן לעומת טענות המשטר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/yokra14970189",
       "published_at": "2026-11-29T04:55:02+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202611292989",
       "published_at": "2026-11-29T00:32:40+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134408",
       "published_at": "2026-11-28T21:28:43+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-rial-falls-near-3-million-us-dollar-sanctions-blockade-weigh",
       "published_at": "2026-11-28T19:33:37+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21951031",
       "published_at": "2026-11-28T17:18:09+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134369",
       "published_at": "2026-11-28T11:46:52+00:00"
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
     "id": "IRAN-11290753-06",
     "title": "שיגור טילי שיוט וקולות נפץ במצר הורמוז",
     "summary": "דיווחים על פיצוצים עזים במצר הורמוז ושיגור טילי שיוט נגד ספינות על ידי משמרות המהפכה מאזור סיריק והאי קשם.",
     "axis": "מצר הורמוז והמפרץ הפרסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T20:28:13+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T20:28:13+00:00",
     "last_update_at": "2026-11-28T20:28:13+00:00",
     "what_is_not_verified": "אימות רשמי של שיגורי טילי השיוט, זהות המטרות ותוצאות הירי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/49994",
       "published_at": "2026-11-28T20:28:13+00:00"
      }
     ],
     "places": [
      {
       "name": "האי קשם, איראן",
       "lat": 26.7687,
       "lon": 55.8477
      },
      {
       "name": "סיריק, איראן",
       "lat": 26.5177,
       "lon": 57.1018
      }
     ]
    },
    {
     "id": "IRAN-11290753-07",
     "title": "הצהרות מפקד חיל הים האיראני על כוונות לשבירת המצור",
     "summary": "מפקד חיל הים האיראני הודיע על תכנון שורת מבצעים צבאיים במטרה לשבור את המצור הימי שהטילה ארצות הברית על נמלי המדינה.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T15:15:40+00:00",
     "last_update_at": "2026-11-28T15:56:01+00:00",
     "what_is_not_verified": "אופי הפעולות המתוכננות ומועד יציאתן לפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134380",
       "published_at": "2026-11-28T15:56:01+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95151",
       "published_at": "2026-11-28T15:15:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11290753-08",
     "title": "תקיפת כלי שיט איראני על ידי פיקוד המרכז של ארה\"ב",
     "summary": "כוחות פיקוד המרכז של ארה\"ב תקפו כלי שיט מסחרי שניסה לצאת מנמל בנדר עבאס תוך הפרת המצור הימי האמריקני.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T15:15:40+00:00",
     "last_update_at": "2026-11-28T15:15:40+00:00",
     "what_is_not_verified": "אישור רשמי של פיקוד המרכז האמריקני או פרטי הנזק שנגרם לכלי השיט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95151",
       "published_at": "2026-11-28T15:15:40+00:00"
      }
     ],
     "places": [
      {
       "name": "בנדר עבאס, איראן",
       "lat": 27.1842,
       "lon": 56.2893
      }
     ]
    },
    {
     "id": "IRAN-11290753-09",
     "title": "דיווחים על פריסת סוללת ת'אאד אמריקנית נוספת בישראל",
     "summary": "כלי תקשורת איראניים ציטטו מקורות מודיעין גלוי זרים שלפיהם הוצבה סוללת הגנה אווירית אמריקנית נוספת מדגם ת'אאד באזור עפולה.",
     "axis": "ישראל - ארה\"ב - איראן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T16:12:22+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T16:12:22+00:00",
     "last_update_at": "2026-11-28T16:12:22+00:00",
     "what_is_not_verified": "אימות של צבא ארצות הברית או צה\"ל לגבי פריסת הסוללה באזור הנטען.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134381",
       "published_at": "2026-11-28T16:12:22+00:00"
      }
     ],
     "places": [
      {
       "name": "עפולה, ישראל",
       "lat": 32.6076,
       "lon": 35.2891
      }
     ]
    },
    {
     "id": "IRAN-11290753-10",
     "title": "הידוק התיאום המבצעי בין צה\"ל לפיקוד המרכז האמריקני",
     "summary": "ראש אגף המבצעים במטכ\"ל קיים פגישות ושיחות שבועיות שוטפות עם מקבילו בסנטקום, על רקע היערכות צבאית לאפשרות של מתקפת מנע באיראן.",
     "axis": "ישראל - ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T09:51:01+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T09:51:01+00:00",
     "last_update_at": "2026-11-28T09:51:01+00:00",
     "what_is_not_verified": "החלטה קונקרטית על מועד או מתווה מתקפת מנע.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383963430",
       "published_at": "2026-11-28T09:51:01+00:00"
      }
     ],
     "places": [
      {
       "name": "תל אביב, ישראל",
       "lat": 32.0853,
       "lon": 34.7818
      }
     ]
    },
    {
     "id": "IRAN-11290753-11",
     "title": "אזהרות איראן לעיראק מפני כניעה ללחצים אמריקניים בגבול",
     "summary": "בכירים במשטר האיראני קראו לממשלת עיראק שלא לפעול בשירות הממשל האמריקני ולא לסגור מעברי גבול בלתי רשמיים, צעד הפוגע בסחר ובהברחות נפט.",
     "axis": "איראן - עיראק - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T10:45:18+00:00",
     "last_update_at": "2026-11-29T06:39:04+00:00",
     "what_is_not_verified": "מידת ההיענות בפועל של שלטונות עיראק לדרישות האיראניות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86335267/SNSC-secretary-urges-Iran-Iraq-to-guard-ties-from-foreign-interference",
       "published_at": "2026-11-29T06:39:04+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/11/28/iran-warns-iraq-against-becoming-trumps-instrument-amid-border-crackdown?traffic_source=rss",
       "published_at": "2026-11-28T23:57:47+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202611284978",
       "published_at": "2026-11-28T16:21:44+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/syrian-kurds-protest-against-baghdad-leader-s-moves-to-assert-central-control",
       "published_at": "2026-11-28T10:45:18+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת צבא איראן כי כטב\"ם אמריקני הוא שתקף את סירת הדיג בסיריק",
    "ההודעה האיראנית על הפלת כטב\"ם ריגול עוין מעל מצר הורמוז",
    "שיוך ששת הכטב\"מים שהתקרבו לבסיס האווירי לייקנהית' בבריטניה לפעילות איראנית ישירה",
    "דיווחים מבוססי מקורות זרים על פריסת סוללת ת'אאד אמריקנית נוספת בעפולה",
    "טענות ערוצי טלגרם בדבר שיגור טילי שיוט על ידי משמרות המהפכה מאזור סיריק והאי קשם"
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
     "value": 3.3094,
     "unit": "ILS",
     "change_pct": -0.54,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "שבירת המצור הימי שהוטל על ידי ארצות הברית",
      "חיזוק התיאום בין זרועות הצי להבטחת הביטחון במצר הורמוז",
      "מניעת התערבות זרה ביחסי הכלכלה והסחר עם עיראק"
     ],
     "inferred": [
      "הפעלת לחץ צבאי אסימטרי בנתיבי השיט כדי לגבות מחיר על המצור הכלכלי",
      "עקיפת העיצומים באמצעות מעברים בלתי רשמיים והסכמי אספקת אנרגיה ארוכי טווח"
     ],
     "forecast": [
      "המשך פעולות הטרדה ושיבוש ימיות במצר הורמוז במקביל לניסיונות ייצוב המטבע המקומי"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "הטלת מצור ימי ובלימת תנועת אמצעי לחימה וחומרים מוברחים דרך כוח משימה ייעודי",
      "תמיכה בצעדי הממשל העיראקי להגבלת הברחות נפט בגבולות"
     ],
     "inferred": [
      "הידוק החנק הכלכלי על טהרן כדי להביא להגבלת פעילותה הצבאית והאזורית",
      "הרחבת התיאום המבצעי וההגנתי עם בעלות ברית באזור למניעת יוזמות התקפיות איראניות"
     ],
     "forecast": [
      "המשך אכיפה נוקשה של המצור הימי וחיזוק פריסת מערכות ההגנה ברחבי המזרח התיכון"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "מניעת איומים קיומיים והתמודדות עם מהלכים בחסות איראן"
     ],
     "inferred": [
      "היערכות צבאית מתקדמת לאפשרות של מתקפת מנע בתיאום הדוק עם פיקוד המרכז האמריקני",
      "שיפור יכולות ההגנה הרב-שכבתית בשילוב מערכות אמריקניות מתקדמות"
     ],
     "forecast": [
      "שמירה על כוננות גבוהה ותיאום שבועי שוטף עם ארצות הברית לקראת פעולה אפשרית"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/11/28/iran-warns-iraq-against-becoming-trumps-instrument-amid-border-crackdown?traffic_source=rss",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/11/us-military-repelled-drones-uk-airbase-month-ft-reports",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/syrian-kurds-protest-against-baghdad-leader-s-moves-to-assert-central-control",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202611284978",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86335267/SNSC-secretary-urges-Iran-Iraq-to-guard-ties-from-foreign-interference",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21951031",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-rial-falls-near-3-million-us-dollar-sanctions-blockade-weigh",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134381",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/49994",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95151",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383963430",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/yokra14970189",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-28T18:24:34+00:00",
  "changes": {
   "IRAN-11290753-01": {
    "kind": "new"
   },
   "IRAN-11290753-02": {
    "kind": "new"
   },
   "IRAN-11290753-03": {
    "kind": "new"
   },
   "IRAN-11290753-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "יירוט רחפנים סמוך לבסיס חיל האוויר בבריטניה בחשד למעורבות איראנית",
    "score": 1.0
   },
   "IRAN-11290753-05": {
    "kind": "new"
   },
   "IRAN-11290753-06": {
    "kind": "possible",
    "prev": "יירוט כלי טיס בלתי מאוישים מעל מצר הורמוז",
    "score": 0.467
   },
   "IRAN-11290753-07": {
    "kind": "new"
   },
   "IRAN-11290753-08": {
    "kind": "possible",
    "prev": "פגיעה אמריקנית בספינת משא שניסתה לחרוג מהמצור הימי על איראן",
    "score": 0.4
   },
   "IRAN-11290753-09": {
    "kind": "same",
    "from": "assessment",
    "to": "assessment",
    "prev": "דיווחים על פריסת סוללת הגנה אווירית אמריקנית בישראל",
    "score": 1.0
   },
   "IRAN-11290753-10": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "הידוק התיאום המבצעי בין צה\"ל לפיקוד המרכז האמריקני",
    "score": 1.0
   },
   "IRAN-11290753-11": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "אזהרה איראנית לעיראק מפני שיתוף פעולה עם הלחץ האמריקני",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-11-29T0340__ukraine-202611290340.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-11-29T03:40:29+00:00",
   "window": {
    "from": "2026-11-28T03:40:29+00:00",
    "to": "2026-11-29T03:40:29+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202611290340"
   },
   "summary": "הלחימה מתאפיינת בחילופי מהלומות אוויריות נרחבות באמצעות כטב\"מים וטילים לעבר תשתיות אנרגיה, גשרים וריכוזי אוכלוסייה בעומק העורף של שני הצדדים. הצבא האוקראיני מתמקד בפגיעה במוקדי פיקוד, בסיסי כטב\"מים ובצירי לוגיסטיקה מרכזיים בקרים ובשטחים שבשליטת רוסיה, בעוד מוסקבה מעמיקה את הפגיעה במערכות האנרגיה לפני עונת החורף. במקביל, קייב מטילה צנזורה על דיווחי נזקים לתשתיות ומפתחת אמצעי יירוט חדשניים להתמודדות עם האיום האווירי הגובר.",
   "fronts": [
    {
     "name": "חזית זפורוז'יה וברדיאנסק",
     "status": "תקיפות אוקראיניות ממוקדות נגד בסיסי יחידות רחפנים רוסיות, במקביל לירי רוסי לעבר מבני מגורים בעיר המחוז"
    },
    {
     "name": "מרחב קרים ומצר קרץ'",
     "status": "מאמץ אוקראיני מתמשך לשיבוש מערכי הגנה והשבתה מוחלטת של תנועת הרכבות והציוד הצבאי על גשר קרים"
    },
    {
     "name": "עורף אוקראינה (קייב, אודסה ופולטבה)",
     "status": "מתקפות רוסיות אינטנסיביות של כטב\"מים הפוגעות באזורי מגורים, מוסדות אזרחיים ומחסני תבואה"
    },
    {
     "name": "מרחב הגבול ומחוז קורסק",
     "status": "תקיפות כטב\"מים אוקראיניות נגד יעדי תחבורה ומטרות בשטח רוסיה, לצד פעילות הגנה אווירית רוסית"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-11290340-01",
     "title": "תקיפה רוסית על זפורוז'יה",
     "summary": "פגיעה רוסית בבניין מגורים רב-קומות בעיר זפורוז'יה גרמה למותו של אדם אחד ולפציעת שניים נוספים, ביניהם ילד.",
     "axis": "זפורוז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T02:57:29+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T02:57:29+00:00",
     "last_update_at": "2026-11-29T02:57:29+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-attack-on-zaporizhzhia-kills-1-injures-2-including-child/",
       "published_at": "2026-11-29T02:57:29+00:00"
      }
     ],
     "places": [
      {
       "name": "זפורוז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-11290340-02",
     "title": "צו נשיאותי באוקראינה להגבלת פרסומים על פגיעה בתשתיות",
     "summary": "הנשיא זלנסקי חתם על צו האוסר על כלי התקשורת לפרסם מידע על היקף הנזקים לתשתיות קריטיות ועל לוחות הזמנים לתיקונן.",
     "axis": "קייב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T17:26:38+00:00",
     "last_update_at": "2026-11-29T01:57:49+00:00",
     "what_is_not_verified": "אופן אכיפת ההנחיה לא פורט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/nov/29/ukraine-war-briefing-kyiv-restricts-media-reporting-of-damage-to-key-infrastructure-from-russian-strikes",
       "published_at": "2026-11-29T01:57:49+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065147/",
       "published_at": "2026-11-28T17:32:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/zelensky-restricts-media-coverage-of-critical-infrastructure-targeted-by-russian-attacks/",
       "published_at": "2026-11-28T17:26:38+00:00"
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
     "id": "UKRAINE-11290340-03",
     "title": "הריגת תושב באזור חרסון",
     "summary": "שרידי גופתו של התושב האחרון בכפר טיאהינקה אותרו בעת הפסקת אש, לאחר שנהרג בידי כוחות רוסיים.",
     "axis": "חרסון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:28:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T00:28:00+00:00",
     "last_update_at": "2026-11-29T00:28:00+00:00",
     "what_is_not_verified": "נסיבות ההרג המדויקות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_ukrinform",
       "url": "https://www.ukrinform.net/rubric-ato/4189564-russian-forces-kill-last-resident-of-tiahynka-in-kherson-region.html",
       "published_at": "2026-11-29T00:28:00+00:00"
      }
     ],
     "places": [
      {
       "name": "טיאהינקה, מחוז חרסון, אוקראינה",
       "lat": 46.7763,
       "lon": 33.0592
      }
     ]
    },
    {
     "id": "UKRAINE-11290340-04",
     "title": "תקיפות אוקראיניות על גשר קרים באמצעות מערך תקשורת חלופי",
     "summary": "דיווחים מצביעים על כך שמתקפות אוקראינה נגד גשר קרים נעזרו במערכת תקשורת לוויינית של חברה ישראלית, לצד הנחיה נשיאותית להשבית את הגשר באופן מוחלט.",
     "axis": "חצי האי קרים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T10:50:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T10:50:00+00:00",
     "last_update_at": "2026-11-28T22:06:31+00:00",
     "what_is_not_verified": "מידת הפגיעה המדויקת והשימוש הרשמי בטכנולוגיה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h10s5p00yxg",
       "published_at": "2026-11-28T22:06:31+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/49975",
       "published_at": "2026-11-28T10:51:37+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/49974",
       "published_at": "2026-11-28T10:50:00+00:00"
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
     "id": "UKRAINE-11290340-05",
     "title": "פגיעות כטב\"מים רוסיים בעיר קייב ובסביבתה",
     "summary": "מתקפת כלי טיס בלתי מאוישים פגעה במבני משרדים, בגן ילדים ובמבני מגורים בקייב וביישובים סמוכים, וגרמה להרוגה אחת ולמספר פצועים.",
     "axis": "קייב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T19:28:00+00:00",
     "last_update_at": "2026-11-28T20:33:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065135/",
       "published_at": "2026-11-28T20:33:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189650-russian-forces-strike-hatne-in-kyiv-region.html",
       "published_at": "2026-11-28T20:26:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189649-attack-damages-eight-houses-in-bila-tserkva.html",
       "published_at": "2026-11-28T19:59:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189640-death-toll-in-kyiv-attack-rises-to-one-with-five-injured.html",
       "published_at": "2026-11-28T19:28:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      },
      {
       "name": "האטנה, מחוז קייב, אוקראינה",
       "lat": 50.3585,
       "lon": 30.3963
      },
      {
       "name": "בילה צרקווה, מחוז קייב, אוקראינה",
       "lat": 49.797,
       "lon": 30.1158
      }
     ]
    },
    {
     "id": "UKRAINE-11290340-06",
     "title": "פגיעה במחסן תבואה במחוז אודסה",
     "summary": "תקיפה רוסית כוונה לעבר תשתית אחסון תבואה במחוז אודסה וגרמה להרס תבואה אוקראינית ביום ציון ההולודומור.",
     "axis": "אודסה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T20:30:41+00:00",
     "last_update_at": "2026-11-28T20:30:41+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_kyiv_independent",
       "url": "https://kyivindependent.com/russia-attacks-odesa-infrastructure-destroying-ukrainian-grain-on-holodomor-remembrance-day/",
       "published_at": "2026-11-28T20:30:41+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11290340-07",
     "title": "תקיפת כטב\"ם רוסי בקרמנצ'וק",
     "summary": "פגיעת כלי טיס בלתי מאויש בחצר בית דירות בקרמנצ'וק גרמה למותה של אישה ולפציעת שישה בני אדם נוספים.",
     "axis": "פולטבה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T18:35:00+00:00",
     "last_update_at": "2026-11-28T18:35:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065153/",
       "published_at": "2026-11-28T18:35:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קרמנצ'וק, מחוז פולטבה, אוקראינה",
       "lat": 49.0929,
       "lon": 33.4308
      }
     ]
    },
    {
     "id": "UKRAINE-11290340-08",
     "title": "מתקפה אוקראינית על בסיס יחידת הרחפנים רוביקון בברדיאנסק",
     "summary": "כוחות הביטחון של אוקראינה ביצעו תקיפה מתואמת נגד בסיס הדרכה ומחסני רחפנים של יחידת 'רוביקון' הרוסית בברדיאנסק הכבושה.",
     "axis": "זפורוז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T17:23:00+00:00",
     "last_update_at": "2026-11-28T18:29:30+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק מבוסס על הערכות מודיעין בלבד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/over-30-killed-ukraine-hits-russias-elite-rubicon-drone-unit-base-in-occupied-zaporizhzhia-oblast/",
       "published_at": "2026-11-28T18:29:30+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065149/",
       "published_at": "2026-11-28T17:23:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11290340-09",
     "title": "יירוט כטב\"מים אוקראיניים מעל שטח רוסיה",
     "summary": "משרד ההגנה הרוסי טען כי מערכות ההגנה יירטו 83 כלי טיס בלתי מאוישים אוקראיניים מעל שישה מחוזות שונים.",
     "axis": "העורף הרוסי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T17:55:49+00:00",
     "last_update_at": "2026-11-28T17:55:49+00:00",
     "what_is_not_verified": "היקף היירוטים לא אומת על ידי מקורות בלתי תלויים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2226441",
       "published_at": "2026-11-28T17:55:49+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11290340-10",
     "title": "נפגעים בתקיפות אוקראיניות במחוז קורסק ובלוגנסק",
     "summary": "מושלים מטעם רוסיה דיווחו על הרוגים ופצועים כתוצאה מפגיעות כטב\"מים ותקיפות אוקראיניות באזורי קורסק ולוגנסק.",
     "axis": "הגבול והשטחים המוחזקים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T17:41:58+00:00",
     "last_update_at": "2026-11-28T17:50:50+00:00",
     "what_is_not_verified": "אין אימות עצמאי לפרטי האירועים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/emergencies/2226439",
       "published_at": "2026-11-28T17:50:50+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/emergencies/2226437",
       "published_at": "2026-11-28T17:41:58+00:00"
      }
     ],
     "places": [
      {
       "name": "לוגנסק, אוקראינה",
       "lat": 48.5717,
       "lon": 39.2973
      }
     ]
    },
    {
     "id": "UKRAINE-11290340-11",
     "title": "הפלת כטב\"ם סילוני באמצעות מערכת לייזר אוקראינית",
     "summary": "גורמים רשמיים באוקראינה הודיעו על יירוט ראשון של כטב\"ם רוסי סילוני באמצעות נשק לייזר נסיוני בשם בליסק.",
     "axis": "הגנה אווירית אוקראינית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T03:19:04+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T03:19:04+00:00",
     "last_update_at": "2026-11-28T03:40:29+00:00",
     "what_is_not_verified": "מיקום היירוט ויכולת הפריסה המבצעית הרחבה של המערכת",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_brave1",
       "url": "https://www.theguardian.com/world/2026/nov/28/ukraine-war-briefing-zelenskyy-criticises-trump-for-calling-putin-his-friend-kyiv-deploys-new-laser-weapon",
       "published_at": "2026-11-28T03:19:04+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות על היקף הנפגעים המדויק בתקיפה על בסיס יחידת רוביקון בברדיאנסק",
    "מספר כלי הטיס הבלתי מאוישים שיירט צבא רוסיה מעל שטח המדינה",
    "הדיווחים לגבי זהות הגורמים הטכנולוגיים ששימשו לתקיפת גשר קרים",
    "ההצעה לשימוש בפסולת רדיואקטיבית מצ'רנוביל לתקיפת ערים ברוסיה"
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
     "value": 1.0957,
     "unit": "USD",
     "change_pct": -0.16,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "השמדה מוחלטת והוצאה לצמיתות מכלל שימוש של גשר קרים כדי לקטוע את האספקה הצבאית הרוסית",
      "איסור פרסום מידע על נזקי תקיפות לתשתיות ואבטחת מתקני האנרגיה לקראת עונת החורף"
     ],
     "inferred": [
      "שיבוש מערכי הכטב\"מים של הצבא הרוסי באמצעות פגיעה במרכזי ההדרכה והפיקוד שלהם",
      "הפחתת היתרון האווירי של רוסיה על ידי פיתוח טכנולוגיות יירוט חדשות מבוססות לייזר"
     ],
     "forecast": [
      "המשך ניסיונות התקיפה הממוקדים נגד נתיבי תחבורה אסטרטגיים ובסיסי שיגור בשטחים המוחזקים",
      "החמרת האכיפה והפיקוח על המידע המופץ בתקשורת וברשתות החברתיות המקומיות"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "המשך הפעילות לסיכול מערכי הכטב\"מים האוקראיניים והגנה על שטח הפדרציה הרוסית",
      "דחיית הניסיונות לקשור בין אירועים היסטוריים להקשרים פוליטיים וצבאיים עכשוויים"
     ],
     "inferred": [
      "הפעלת לחץ מוגבר על התשתיות האזרחיות והאנרגטיות של אוקראינה עם התקרבות החורף",
      "שימור צירי התנועה והאספקה הלוגיסטית לחצי האי קרים למרות הפגיעות החוזרות"
     ],
     "forecast": [
      "הסלמה נוספת בתקיפות כטב\"מים וטילים לעבר תשתיות דלק, אנרגיה ותחבורה ברחבי אוקראינה",
      "תגבור מערכי ההגנה האווירית באזורי הגבול וסביב מתקנים אסטרטגיים בעומק רוסיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/nov/28/ukraine-war-briefing-zelenskyy-criticises-trump-for-calling-putin-his-friend-kyiv-deploys-new-laser-weapon",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/over-30-killed-ukraine-hits-russias-elite-rubicon-drone-unit-base-in-occupied-zaporizhzhia-oblast/",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065149/",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/emergencies/2226437",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/49974",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4189640-death-toll-in-kyiv-attack-rises-to-one-with-five-injured.html",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/h10s5p00yxg",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-28T08:21:21+00:00",
  "changes": {
   "UKRAINE-11290340-01": {
    "kind": "new"
   },
   "UKRAINE-11290340-02": {
    "kind": "new"
   },
   "UKRAINE-11290340-03": {
    "kind": "new"
   },
   "UKRAINE-11290340-04": {
    "kind": "new"
   },
   "UKRAINE-11290340-05": {
    "kind": "possible",
    "prev": "תקיפה רוסית על תחנת כוח במחוז קייב",
    "score": 0.633
   },
   "UKRAINE-11290340-06": {
    "kind": "new"
   },
   "UKRAINE-11290340-07": {
    "kind": "possible",
    "prev": "פגיעה במוסדות חינוך בקרמנצ'וק",
    "score": 0.633
   },
   "UKRAINE-11290340-08": {
    "kind": "new"
   },
   "UKRAINE-11290340-09": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "טענה רוסית ליירוט מאסיבי של כטב\"מים אוקראיניים",
    "score": 0.65
   },
   "UKRAINE-11290340-10": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "נפגעים בתקיפות רוסיות במחוז דונצק",
    "score": 0.65
   },
   "UKRAINE-11290340-11": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "יירוט מבצעי ראשון באמצעות נשק לייזר אוקראיני",
    "score": 1.0
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-11-29T0758__north-202611290758.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-11-29T07:58:47+00:00",
   "window": {
    "from": "2026-11-28T07:58:47+00:00",
    "to": "2026-11-29T07:58:47+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "north-202611290758"
   },
   "summary": "הגזרה הצפונית מתאפיינת בפעילות צבאית עצימה לצד מתיחות גבולות ישירה בין ישראל לכוחות מקומיים בלבנון ובסוריה. בדרום לבנון נמשכות תקיפות אוויריות והפגזות של צה\"ל, במקביל למאמצי שיקום ולטענות משפטיות של הממשל הלבנוני בדבר פגיעה בתשתיות ובסביבה. בדרום סוריה צה\"ל מבצע חדירות קרקעיות, מקים חסימות בנתיבים חקלאיים ומגביל גישה למקורות מים ואדמות.",
   "fronts": [
    {
     "name": "דרום לבנון - גבול הצפון",
     "status": "לחימה פעילה, תקיפות אוויריות והפגזות ישראליות"
    },
    {
     "name": "דרום סוריה (קוניטרה ודרעא)",
     "status": "חדירות צה\"ל וחסימת תשתיות חקלאיות"
    },
    {
     "name": "צפון סוריה (מרחב חלב)",
     "status": "אי-יציבות ביטחונית ונפגעים מנפלי מוקשים"
    }
   ],
   "events": [
    {
     "id": "NORTH-11290758-01",
     "title": "חסימת הדרך לסכר אל-מנטרה בקוניטרה בידי צה\"ל",
     "summary": "כוחות צה\"ל חסמו בגדר תיל את הדרך המובילה לסכר אל-מנטרה באזור קוניטרה בסוריה, ובכך מנעו גישה לשטחים חקלאיים ולכפרים באזור.",
     "axis": "דרום סוריה וישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T20:09:06+00:00",
     "last_update_at": "2026-11-28T20:09:06+00:00",
     "what_is_not_verified": "האם החסימה נועדה לאבטחת בסיס סמוך והיקף המעצרים שבוצעו במקום.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/11/israeli-army-closes-road-to-al-mantara-dam-in-quneitra/",
       "published_at": "2026-11-28T20:09:06+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-11290758-02",
     "title": "חדירה צבאית ישראלית באזור ואדי א-רוקאד",
     "summary": "שמונה כלי רכב צבאיים של ישראל ביצעו חדירה בפאתי ואדי א-רוקאד באזור הכפרי המערבי של דרעא בדרום סוריה.",
     "axis": "דרום סוריה וישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T20:09:06+00:00",
     "last_update_at": "2026-11-28T20:09:06+00:00",
     "what_is_not_verified": "פרטי הפעילות המדויקים וממדי ההפרות המיוחסות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/11/israeli-army-closes-road-to-al-mantara-dam-in-quneitra/",
       "published_at": "2026-11-28T20:09:06+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-11290758-03",
     "title": "תקיפות והפגזות ישראליות בדרום לבנון",
     "summary": "תקיפות אוויריות, הפגזות ארטילריות ופיצוצים ישראליים פגעו בעיירות שונות בדרום לבנון, כולל כפר תבנית, ברעשית, עינאתא ובנת ג'בייל.",
     "axis": "לבנון וישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T17:46:57+00:00",
     "last_update_at": "2026-11-28T17:46:57+00:00",
     "what_is_not_verified": "היקף הנפגעים או הנזק המדויק בכל יעד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/156547/",
       "published_at": "2026-11-28T17:46:57+00:00"
      }
     ],
     "places": [
      {
       "name": "בנת ג'בייל, לבנון",
       "lat": 33.1195,
       "lon": 35.4328
      }
     ]
    },
    {
     "id": "NORTH-11290758-04",
     "title": "האשמת ישראל בפינוי הריסות להעלמת ראיות לפשעי מלחמה",
     "summary": "השרה לאיכות הסביבה בלבנון טענה כי פינוי הריסות בדרום המדינה על ידי צה\"ל נועד להעלים ראיות המעידות על פשעי מלחמה ישראליים.",
     "axis": "לבנון וישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T02:31:23+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T02:31:23+00:00",
     "last_update_at": "2026-11-29T02:31:23+00:00",
     "what_is_not_verified": "האם פינוי ההריסות נעשה במכוון להעלמת ראיות משפטיות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/lebanese-minister-says-israel-clearing-rubble-erase-war-crimes-evidence",
       "published_at": "2026-11-29T02:31:23+00:00"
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
     "id": "NORTH-11290758-05",
     "title": "היערכות חטיבת הנח\"ל לאפשרות חזרה ללחימה בצפון",
     "summary": "מפקדים בחטיבת הנח\"ל מסרו על אימונים להתמודדות עם רחפנים וסיורים בבופור כהכנה לאפשרות חידוש הלחימה בצפון לאחר התמרון הקודם בלבנון.",
     "axis": "לבנון וישראל",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T04:13:04+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T04:13:04+00:00",
     "last_update_at": "2026-11-29T04:13:04+00:00",
     "what_is_not_verified": "עיתוי אפשרי לחידוש לחימה בפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/yokra14972272",
       "published_at": "2026-11-29T04:13:04+00:00"
      }
     ],
     "places": [
      {
       "name": "הבופור, לבנון",
       "lat": 33.3243,
       "lon": 35.5321
      }
     ]
    },
    {
     "id": "NORTH-11290758-06",
     "title": "חשיפת אי-אישור פעולה צבאית נגד מוצב חיזבאללה בהר דב ב-2023",
     "summary": "גורמים ששירתו באוגדה 91 דיווחו כי בשנת 2023 זוהתה מבעוד מועד תשתית בטון של רדואן בהר דב, אך הדרג המדיני דחה את הדרישה לסלקה בשל חשש מהסלמה.",
     "axis": "לבנון וישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T04:12:40+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T04:12:40+00:00",
     "last_update_at": "2026-11-29T04:12:40+00:00",
     "what_is_not_verified": "אמיתות השיקולים שיוחסו לדרג המדיני בזמן אמת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/yokra14972692",
       "published_at": "2026-11-29T04:12:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-11290758-07",
     "title": "פיצוץ מוקש שהותיר משטר אסד בצפון סוריה",
     "summary": "מוקש ישן שהותיר משטר אסד התפוצץ ליד חיאן במחוז חלב, וגרם למותו של ילד ולפציעת אביו.",
     "axis": "צפון סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T13:55:47+00:00",
     "last_update_at": "2026-11-28T13:55:47+00:00",
     "what_is_not_verified": "פרטי הנפגעים ומיקום מדויק של שדה המוקשים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/child-killed-father-wounded-in-landmine-blast-in-northern-syria/4141446",
       "published_at": "2026-11-28T13:55:47+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "הטענה שישראל מפנה הריסות בדרום לבנון במטרה מפורשת למחוק ראיות לפשעי מלחמה",
    "היקף הנפגעים או הנזקים המדויקים בתקיפות בכפר תבנית ובסביבתה",
    "מספר המעצרים שביצע צה\"ל באזור סכר אל-מנטרה",
    "הפרטים וההיקף של 11 ההפרות שיוחסו לישראל באזור דרעא"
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
     "value": 3.3094,
     "unit": "ILS",
     "change_pct": -0.54,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "שמירה על אזורי הביטחון בגבולות והגנה מפני חזרת מחבלים ליישובים"
     ],
     "inferred": [
      "מניעת התבססות של גורמים עוינים ליד מוצבי צה\"ל בדרום סוריה",
      "פגיעה מתמשכת ביכולות חיזבאללה בדרום לבנון לקראת אפשרות להסלמה נוספת"
     ],
     "forecast": [
      "המשך פעולות מנע וחסימות צירים בסוריה במקביל לתקיפות שוטפות בלבנון"
     ]
    },
    {
     "actor": "לבנון (ממשל רשמי)",
     "declared": [
      "אי-שימוש בשטח המדינה כבסיס לפגיעה במדינות אחרות",
      "הגשת תלונות ותיעוד נזקים ופשעי מלחמה למועצת זכויות האדם"
     ],
     "inferred": [
      "ניסיון לייצר לחץ בינלאומי לעצירת פעולות צה\"ל וקבלת פיצויים",
      "ייצוב היחסים הדיפלומטיים עם מדינות ערב"
     ],
     "forecast": [
      "הגברת המאמצים הדיפלומטיים והמשפטיים בזירה הבינלאומית מול פעילות צה\"ל"
     ]
    },
    {
     "actor": "סוריה (השלטון החדש)",
     "declared": [
      "שיקום הצבא בסיוע הסכמים אזוריים",
      "מתן עדיפות לשיקום תשתיות וקליטת פליטים חוזרים"
     ],
     "inferred": [
      "שמירה על מרחק מעימות צבאי ישיר מול צה\"ל בדרום המדינה עקב קשיים פנימיים"
     ],
     "forecast": [
      "התמקדות בביסוס משטר ושיקום אזרחי על אף חיכוכי הגבול עם ישראל"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/156547/",
     "accessed_at": "2026-11-29T07:58:47+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/child-killed-father-wounded-in-landmine-blast-in-northern-syria/4141446",
     "accessed_at": "2026-11-29T07:58:47+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/11/israeli-army-closes-road-to-al-mantara-dam-in-quneitra/",
     "accessed_at": "2026-11-29T07:58:47+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/lebanese-minister-says-israel-clearing-rubble-erase-war-crimes-evidence",
     "accessed_at": "2026-11-29T07:58:47+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/yokra14972692",
     "accessed_at": "2026-11-29T07:58:47+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-28T18:44:08+00:00",
  "changes": {
   "NORTH-11290758-01": {
    "kind": "new"
   },
   "NORTH-11290758-02": {
    "kind": "new"
   },
   "NORTH-11290758-03": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "תקיפות והפגזות של צה\"ל במספר מוקדים בדרום לבנון",
    "score": 1.0
   },
   "NORTH-11290758-04": {
    "kind": "new"
   },
   "NORTH-11290758-05": {
    "kind": "new"
   },
   "NORTH-11290758-06": {
    "kind": "new"
   },
   "NORTH-11290758-07": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "פיצוץ מוקש שהותיר משטר אסד בצפון סוריה",
    "score": 1.0
   }
  }
 }
};
