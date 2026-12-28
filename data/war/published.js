/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-28T2121__yemen-202612282121.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-28T21:21:02+00:00",
   "window": {
    "from": "2026-12-27T21:21:02+00:00",
    "to": "2026-12-28T21:21:02+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612282121"
   },
   "summary": "הלחימה בתימן מתמקדת במחוז תעז, שבו מנהלים כוחות ממשלת תימן הנתמכים בידי סעודיה קרבות עזים מול החות'ים בניסיון לשבור את המצור על העיר. במקביל נמשכים חילופי מהלומות הכוללים יירוט כלי טיס חות'יים בידי סעודיה וטענות חות'יות לתקיפות אוויריות סעודיות נרחבות, לצד מאמצי תעמולה חות'יים נגד ישראל.",
   "fronts": [
    {
     "name": "מחוז תעז",
     "status": "לחימה בעצימות גבוהה סביב המצור על העיר ומות מפקד בכיר בצבא תימן"
    },
    {
     "name": "גבול סעודיה-תימן והמרחב האווירי",
     "status": "יירוט כטב\"מים חות'יים ודיווחים על תקיפות אוויריות של מטוסי קרב סעודיים"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12282121-01",
     "title": "הריגתו של מפקד בכיר בצבא תימן בקרבות בתעז",
     "summary": "מפקד בכיר בצבא תימן, חמדי שוכרי א-סביחי, נהרג במהלך הובלת מערכה לפריצת המצור שהטילו החות'ים על העיר תעז. דובר החות'ים קיבל אחריות על הפגיעה בו.",
     "axis": "תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T16:34:16+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T16:34:16+00:00",
     "last_update_at": "2026-12-28T20:23:58+00:00",
     "what_is_not_verified": "הפרטים המדויקים על נסיבות הפגיעה ואופן הפעולה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/28/yemeni-army-commander-leading-troops-against-houthis-killed-in-taiz?traffic_source=rss",
       "published_at": "2026-12-28T20:23:58+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22161527",
       "published_at": "2026-12-28T16:34:16+00:00"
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
     "id": "YEMEN-12282121-02",
     "title": "דיווח של החות'ים על תקיפות אוויריות סעודיות נרחבות",
     "summary": "דובר צבאי מטעם החות'ים טען כי מטוסי קרב סעודיים שהמריאו מנג'ראן ומח'מיס מושייט ביצעו 204 תקיפות אוויריות ושיגורי טילים לעבר מטרות אזרחיות בצנעא ובמחוזות נוספים, וגרמו לנפגעים.",
     "axis": "סעודיה-תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T17:33:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T17:33:00+00:00",
     "last_update_at": "2026-12-28T17:33:00+00:00",
     "what_is_not_verified": "מספר התקיפות, היות המטרות אזרחיות ומידת הנפגעים מבוססים על טענת החות'ים בלבד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-attacks-targeted-civilians-killed-children-yemen-houthis-say",
       "published_at": "2026-12-28T17:33:00+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      },
      {
       "name": "נג'ראן, סעודיה",
       "lat": 17.544,
       "lon": 44.2247
      },
      {
       "name": "ח'מיס מושייט, סעודיה",
       "lat": 18.3,
       "lon": 42.7333
      }
     ]
    },
    {
     "id": "YEMEN-12282121-03",
     "title": "דיווח צבא תימן על פגיעה במאות פעילי חות'ים בתעז",
     "summary": "צבא תימן הודיע על ביצוע למעלה מאלף מבצעים צבאיים נגד עמדות והתקהלויות של החות'ים במחוז תעז, וטען כי נוטרלו מאות חמושים בין הרוגים לפצועים.",
     "axis": "תעז",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T17:13:43+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-28T17:13:43+00:00",
     "last_update_at": "2026-12-28T17:13:43+00:00",
     "what_is_not_verified": "מספרי המבצעים ומספר הנפגעים בצד החות'י לא אומתו באופן עצמאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_a975e5d9a0189936",
       "url": "https://www.sabanew.net/viewstory/158516",
       "published_at": "2026-12-28T17:13:43+00:00"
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
     "id": "YEMEN-12282121-04",
     "title": "החלטה שלטונית בתימן להידוק הפיקוח על חברות באזורי החות'ים",
     "summary": "שר התעשייה והמסחר בממשלת תימן פרסם החלטה רשמית להגברת הבקרה והפיקוח על חברות ומתקנים הפועלים בשטחים הנתונים לשליטת החות'ים.",
     "axis": "כלכלי-פנימי בתימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T13:34:36+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T13:34:36+00:00",
     "last_update_at": "2026-12-28T13:34:36+00:00",
     "what_is_not_verified": "דרכי האכיפה המעשיות של ההחלטה בשטחי השליטה של החות'ים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_daf21430af602a1d",
       "url": "https://www.sabanew.net/viewstory/158497",
       "published_at": "2026-12-28T13:34:36+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12282121-05",
     "title": "שידור תעמולה של החות'ים המציג ריאיון מזויף עם ראש ממשלת ישראל",
     "summary": "בתוכנית טלוויזיה של כלי תקשורת המזוהה עם החות'ים שודרו תכנים נגד ישראל שכללו שימוש בבינה מלאכותית ליצירת ריאיון מזויף עם ראש הממשלה בנימין נתניהו.",
     "axis": "תעמולה חות'ית מול ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T11:33:34+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T11:33:34+00:00",
     "last_update_at": "2026-12-28T11:33:34+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/r1opejkfme",
       "published_at": "2026-12-28T11:33:34+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12282121-06",
     "title": "יירוט כלי טיס בלתי מאוישים של החות'ים בידי סעודיה",
     "summary": "כוחות הביטחון של סעודיה יירטו שלושה כלי טיס בלתי מאוישים ששוגרו על ידי החות'ים, במקביל להתמשכות הקרבות בין הצדדים במחוז תעז שבתימן.",
     "axis": "סעודיה-תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T07:22:38+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T07:22:38+00:00",
     "last_update_at": "2026-12-28T07:22:38+00:00",
     "what_is_not_verified": "מיקום היירוט המדויק ויעדי התקיפה של כלי הטיס",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/us-turns-its-sights-cuba-iran-rejects-terms-talks",
       "published_at": "2026-12-28T07:22:38+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    }
   ],
   "not_verified": [
    "טענת החות'ים ל-204 תקיפות אוויריות סעודיות ופגיעה באזרחים",
    "מספר הנפגעים והפעולות שטען צבא תימן כי ביצע נגד החות'ים בתעז",
    "פרטי נסיבות מותו המדויקות של הגנרל חמדי שוכרי א-סביחי"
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
     "value": 3.3249,
     "unit": "ILS",
     "change_pct": 0.67,
     "source_id": "src_ecb",
     "as_of": "2026-12-28T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "המשך מאבק נגד ישראל וסעודיה",
      "שמירה על המצור ועל עמדות הכוח במחוז תעז"
     ],
     "inferred": [
      "שימור הלחץ הצבאי על מוקדי הממשל התימני והרחבת השפעתם באמצעות לוחמת כטב\"מים ותעמולה"
     ],
     "forecast": [
      "המשך שיגור כלי טיס לעבר מטרות סעודיות והתבצרות במערכה סביב תעז"
     ]
    },
    {
     "actor": "ממשלת תימן והקואליציה בהובלת סעודיה",
     "declared": [
      "שבירת המצור על העיר תעז והגנה על אוכלוסייתה",
      "הידוק הפיקוח הכלכלי על מוסדות בשטחי שלטון החות'ים"
     ],
     "inferred": [
      "החלשת היכולות הצבאיות והאחיזה הכלכלית של החות'ים בתימן ומניעת תקיפות חוצות גבול"
     ],
     "forecast": [
      "המשך פעילות צבאית התקפית בתעז למרות אובדן הפיקוד הבכיר בשטח"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/28/yemeni-army-commander-leading-troops-against-houthis-killed-in-taiz?traffic_source=rss",
     "accessed_at": "2026-12-28T21:21:02+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22161527",
     "accessed_at": "2026-12-28T21:21:02+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-attacks-targeted-civilians-killed-children-yemen-houthis-say",
     "accessed_at": "2026-12-28T21:21:02+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/us-turns-its-sights-cuba-iran-rejects-terms-talks",
     "accessed_at": "2026-12-28T21:21:02+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158497",
     "accessed_at": "2026-12-28T21:21:02+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/r1opejkfme",
     "accessed_at": "2026-12-28T21:21:02+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-28T07:51:01+00:00",
  "changes": {
   "YEMEN-12282121-01": {
    "kind": "new"
   },
   "YEMEN-12282121-02": {
    "kind": "new"
   },
   "YEMEN-12282121-03": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "פגיעת טילים וכטב\"מים בתעז וחילופי האשמות לגבי פגיעה בשוק",
    "score": 0.817
   },
   "YEMEN-12282121-04": {
    "kind": "new"
   },
   "YEMEN-12282121-05": {
    "kind": "new"
   },
   "YEMEN-12282121-06": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "תקיפת כלי שיט בים האדום על ידי הקואליציה בהובלת סעודיה",
    "score": 0.65
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-28T2105__iran-202612282105.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-28T21:05:53+00:00",
   "window": {
    "from": "2026-12-27T21:05:53+00:00",
    "to": "2026-12-28T21:05:53+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612282105"
   },
   "summary": "המתיחות בין וושינגטון לטהראן מתמקדת במרחב הימי סביב מצר הורמוז, שם נרשמות פגיעות במכליות נפט לצד חילופי האשמות בין המדינות. ארצות הברית מפעילה מצור ימי ומציגה עמדה תקיפה המשלבת דרישה למשא ומתן עם רמזים על פגיעה במשטר, בעוד איראן פועלת לשינוי נתיבי הסחר היבשתיים שלה ומאשימה את הממשל האמריקאי בהכנת תקיפות חדשות. בזירה הפוליטית בישראל מושמעות קריאות להפלת המשטר האיראני על רקע פעולות צבאיות מול שלוחותיה באזור.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ",
     "status": "הסלמה ימית הכוללת פגיעה במכליות, דיווחים על פיצוצים ושיבוש נתיבי שייט."
    },
    {
     "name": "המצור הימי והלחץ הכלכלי על איראן",
     "status": "החרפת המגבלות על ייצוא הנפט האיראני וצמצום תנועת הרכבות הבינלאומית."
    },
    {
     "name": "הזירה המדינית-הרתעתית (ארה\"ב-איראן)",
     "status": "אזהרות הדדיות, דחיית הצעות מגעים והצהרות בנוגע ליציבות המשטר בטהראן."
    },
    {
     "name": "ישראל - שלוחות איראן",
     "status": "פגיעות מוצהרות בבכירי ארגונים הנתמכים על ידי טהראן לצד קריאות להפלת המשטר."
    }
   ],
   "events": [
    {
     "id": "IRAN-12282105-01",
     "title": "פגיעה במכלית במצר הורמוז",
     "summary": "מכלית שיצאה ממצר הורמוז נפגעה מקליע לא מזוהה סמוך לקומזאר שבעומאן, ואיש צוות אחד נפצע.",
     "axis": "מצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T17:04:56+00:00",
     "last_update_at": "2026-12-28T17:04:56+00:00",
     "what_is_not_verified": "זהות הקליע והגורם ששיגר אותו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_ukmto",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/ukmto-tanker-struck-unknown-projectile-hormuz",
       "published_at": "2026-12-28T17:04:56+00:00"
      }
     ],
     "places": [
      {
       "name": "קומזאר, עומאן",
       "lat": 26.3383,
       "lon": 56.4099
      },
      {
       "name": "מצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12282105-02",
     "title": "דיווח משמרות המהפכה על פיצוץ שתי מכליות נפט",
     "summary": "בזרוע הימית של משמרות המהפכה טענו כי שתי מכליות נפט עלו באש לאחר פיצוצים ליד ח'סב שבעומאן, בטענה שפעלו בנתיבים אסורים.",
     "axis": "מצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T12:42:58+00:00",
     "last_update_at": "2026-12-28T13:00:10+00:00",
     "what_is_not_verified": "סיבת הפיצוצים, זהות המכליות ומידת הנזק בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_03cb28a67c163bb8",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-oil-tankers-explode-near-oman-strait-hormuz-irgc",
       "published_at": "2026-12-28T13:00:10+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_03cb28a67c163bb8",
       "url": "https://en.irna.ir/news/86361597/Two-more-offending-tankers-catch-fire-in-Strait-of-Hormuz",
       "published_at": "2026-12-28T12:42:58+00:00"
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
     "id": "IRAN-12282105-03",
     "title": "התייחסות נשיא ארצות הברית לשליטה במצר הורמוז ולמערכה מול איראן",
     "summary": "הנשיא טראמפ טען כי ארצות הברית שולטת לחלוטין במצר הורמוז ומפיקה ממנו נפט רב, והציג את המלחמה עם איראן כמערכה שהובילה להחלפת משטרים קודמים.",
     "axis": "ארצות הברית - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T15:46:59+00:00",
     "last_update_at": "2026-12-28T18:46:23+00:00",
     "what_is_not_verified": "טענת הנשיא בדבר שליטה מוחלטת במצר והפלת המשטרים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50817",
       "published_at": "2026-12-28T18:46:23+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/we-may-go-all-way-trump-says-cuba-strikes-us-national-interest-regime-change-possible",
       "published_at": "2026-12-28T18:17:34+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-describes-iran-shell-country",
       "published_at": "2026-12-28T15:46:59+00:00"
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
     "id": "IRAN-12282105-04",
     "title": "אזהרת ארצות הברית בעקבות פעילות צבאית איראנית",
     "summary": "הנשיא טראמפ הזהיר את טהראן בשל התגברות הפעילות הצבאית שלה וציין כי עודכן מראש על תקיפה ישראלית נגד בכיר בחזבאללה.",
     "axis": "ארצות הברית - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T20:49:16+00:00",
     "last_update_at": "2026-12-27T21:05:53+00:00",
     "what_is_not_verified": "היקף הפעילות הצבאית האיראנית שאוזכרה",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136008",
       "published_at": "2026-12-27T20:50:25+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95502",
       "published_at": "2026-12-27T20:49:16+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12282105-05",
     "title": "דחיית הצעה אמריקאית לשיחות בידי טהראן",
     "summary": "באיראן דחו פרסום על אודות מכתב של סגן הנשיא ואנס ושר האוצר בסנט הקורא לשיחות ישירות, וכינו אותו תעמולה שמטרתה הכשרת תקיפה עתידית.",
     "axis": "ארצות הברית - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T17:16:46+00:00",
     "last_update_at": "2026-12-28T17:16:46+00:00",
     "what_is_not_verified": "תוכן המכתב וערוצי העברתו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/28/iran-dismisses-us-proposal-of-direct-talks",
       "published_at": "2026-12-28T17:16:46+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12282105-06",
     "title": "טענות לתקיפת ספינות ומל\"טים אמריקאיים",
     "summary": "דובר משמרות המהפכה לעג לנשיא ארצות הברית וטען כי ספינות מלחמה נמלטות, כטב\"מים מופלים ומכליות בוערות על רקע עליית מחירי הנפט.",
     "axis": "ארצות הברית - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T18:15:18+00:00",
     "last_update_at": "2026-12-28T18:15:18+00:00",
     "what_is_not_verified": "אימות טענות משמרות המהפכה בדבר הפלת מל\"טים והימלטות ספינות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-trump-lost-touch-reality",
       "published_at": "2026-12-28T18:15:18+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12282105-07",
     "title": "התמודדות איראן עם המצור הימי האמריקאי",
     "summary": "בשל המצור הימי המוטל עליה, הנהלת הרכבות של איראן צמצמה בחצי את מעבר המטענים הבינלאומי כדי להפנות קיבולת למסחר המקומי, במקביל לתכנון מכירת נפט לציבור.",
     "axis": "סנקציות ומצור כלכלי",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-27T22:59:21+00:00",
     "last_update_at": "2026-12-28T07:32:46+00:00",
     "what_is_not_verified": "מידת ההשפעה הכלכלית המדויקת של המהלכים על גירעונות הנפט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612286454",
       "published_at": "2026-12-28T07:32:46+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612273812",
       "published_at": "2026-12-27T22:59:21+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12282105-08",
     "title": "דיווח על פגישה חשאית בטורקיה בין איש מפלגה איראני לשליח אמריקאי",
     "summary": "כלי תקשורת באיראן דיווחו על פגישה חשאית שנערכה בטורקיה בין מזכ\"ל מפלגת הבונים הרפורמיסטית לבין השליח האמריקאי סטיב ויטקוף, בנושא עסקת נפט.",
     "axis": "ארצות הברית - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T18:39:53+00:00",
     "last_update_at": "2026-12-28T18:39:53+00:00",
     "what_is_not_verified": "עצם קיום הפגישה ותוכנה, שלא אושרו על ידי המשתתפים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iranian-party-holds-suspicious-meeting-witkoff-iranian-media-reports",
       "published_at": "2026-12-28T18:39:53+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12282105-09",
     "title": "הצהרת ראש האופוזיציה בישראל בנושא המשטר בטהראן",
     "summary": "בנימין נתניהו קרא להפלת המשטר באיראן והבטיח להעניק גיבוי לממשלה בישראל אם תפעל למימוש יעד זה.",
     "axis": "ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T13:48:27+00:00",
     "last_update_at": "2026-12-28T13:48:27+00:00",
     "what_is_not_verified": "אין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/politics/article/22159347",
       "published_at": "2026-12-28T13:48:27+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת ארצות הברית כי היא מחזיקה בשליטה מוחלטת במצר הורמוז",
    "טענות משמרות המהפכה לגבי הימלטות ספינות מלחמה אמריקאיות והפלת כלי טיס",
    "הגורם ששיגר את הקליע שפגע במכלית סמוך לקומזאר",
    "דיווח סוכנות תסנים בדבר פגישה חשאית בין השליח סטיב ויטקוף לפוליטיקאי איראני בטורקיה",
    "טענות נשיא ארצות הברית בדבר חיסול מוחלט של שני משטרים קודמים באיראן"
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
     "value": 3.3249,
     "unit": "ILS",
     "change_pct": 0.67,
     "source_id": "src_ecb",
     "as_of": "2026-12-28T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ארצות הברית",
     "declared": [
      "שמירה על מצר הורמוז פתוח לזרימת נפט עולמית",
      "הגנה על הביטחון הלאומי ומניעת התחמשות עוינת",
      "קיום מגעים ישירים מול טהראן בתנאים של עמידה בהתחייבויות"
     ],
     "inferred": [
      "הפעלת לחץ מרבי באמצעות מצור ימי לשחיקת כלכלת איראן",
      "איתות לאיראן על יכולת ונכונות לפעול לפגיעה בהנהגתה כפי שנעשה בזירות אחרות"
     ],
     "forecast": [
      "המשך אכיפת המצור הימי לצד שמירה על מוכנות לפעולות צבאיות ממוקדות"
     ]
    },
    {
     "actor": "איראן",
     "declared": [
      "דחיית הצעות לשיחות המוצגות כמסע תעמולה לפני תקיפה",
      "הגנה על האינטרסים הלאומיים ושמירה על ריבונותה",
      "אכיפת הגבלות ימיות על כלי שיט במצר הורמוז"
     ],
     "inferred": [
      "הפעלת לחץ נגדי במצר הורמוז להעלאת מחירי האנרגיה וערעור הביטחון הימי",
      "מציאת פתרונות עוקפי מצור דרך מסחר יבשתי ושינוע פנימי"
     ],
     "forecast": [
      "המשך חיכוך ימי נקודתי במפרץ ללא גלישה לעימות חזיתי כולל"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "קריאה להפלת המשטר בטהראן והבעת נכונות לתמוך בפעולות בכיוון זה",
      "פגיעה בבכירי ארגונים הנתמכים על ידי איראן"
     ],
     "inferred": [
      "תיאום צבאי ומדיני הדוק מול וושינגטון לפגיעה ביכולות הציר האיראני",
      "קידום שינויים אזוריים במקביל להחלשת כוחה של טהראן"
     ],
     "forecast": [
      "המשך פעילות סיכול ומאמץ מדיני להגברת הלחץ הבינלאומי על איראן"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/28/iran-dismisses-us-proposal-of-direct-talks",
     "accessed_at": "2026-12-28T21:05:53+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612273812",
     "accessed_at": "2026-12-28T21:05:53+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86361597/Two-more-offending-tankers-catch-fire-in-Strait-of-Hormuz",
     "accessed_at": "2026-12-28T21:05:53+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/politics/article/22159347",
     "accessed_at": "2026-12-28T21:05:53+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iranian-party-holds-suspicious-meeting-witkoff-iranian-media-reports",
     "accessed_at": "2026-12-28T21:05:53+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136008",
     "accessed_at": "2026-12-28T21:05:53+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50817",
     "accessed_at": "2026-12-28T21:05:53+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95502",
     "accessed_at": "2026-12-28T21:05:53+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-28T07:18:49+00:00",
  "changes": {
   "IRAN-12282105-01": {
    "kind": "new"
   },
   "IRAN-12282105-02": {
    "kind": "possible",
    "prev": "פגיעת קליע בלתי מזוהה במכלית נפט מול חופי עומאן",
    "score": 0.633
   },
   "IRAN-12282105-03": {
    "kind": "possible",
    "prev": "פגיעת מוקשים ימיים במכליות נפט מזרחי ממיצר הורמוז",
    "score": 0.633
   },
   "IRAN-12282105-04": {
    "kind": "new"
   },
   "IRAN-12282105-05": {
    "kind": "new"
   },
   "IRAN-12282105-06": {
    "kind": "new"
   },
   "IRAN-12282105-07": {
    "kind": "new"
   },
   "IRAN-12282105-08": {
    "kind": "new"
   },
   "IRAN-12282105-09": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-28T2107__ukraine-202612282107.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-28T21:07:52+00:00",
   "window": {
    "from": "2026-12-27T21:07:52+00:00",
    "to": "2026-12-28T21:07:52+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "ukraine-202612282107"
   },
   "summary": "צבא אוקראינה החל להפעיל מבצעית טילים בליסטיים מתוצרת עצמית לתקיפת מטרות ביטחוניות ותעשייתיות בעומק שטח רוסיה, במקביל לעיכובים קריטיים באספקת טילי יירוט מערביים עבור מערכות ההגנה האווירית שלו. מנגד, הכוחות הרוסיים ממשיכים לפגוע בריכוזי אוכלוסייה אזרחיים, נערכים למתקפת טילים נרחבת נגד מתקני אנרגיה ומים, ומפעילים לוחמה אלקטרונית לשיבוש קשר בחזית זפוריז'יה. לצד הלחימה הושגו הבנות על עסקת חילופי מאות שבויים, בעוד מוסקבה נאלצה להודות באירוע חריג שבו חדר טיל שיוט שלה למרחב האווירי של פינלנד.",
   "fronts": [
    {
     "name": "זפוריז'יה",
     "status": "שיבושי תקשורת לוויינית כתוצאה מלוחמה אלקטרונית רוסית ופעולות אוקראיניות לביצור קווי ההגנה"
    },
    {
     "name": "סומי",
     "status": "פגיעות כטב\"מים רוסיים במתקני תשתית אזרחיים ובקרבת מקלטים עם נפגעים בנפש"
    },
    {
     "name": "חזית הדרום (חרסון ומיקולאייב)",
     "status": "פינוי כפוי וסינון של עשרות תושבים בלשון היבשה קינבורן ודיווחים על חילופי תקיפות הדדיים באולשקי"
    },
    {
     "name": "עומק שטח רוסיה",
     "status": "תקיפות אוקראיניות ממוקדות נגד מפעלים אוויריים, רכיבים אלקטרוניים ומערכות הגנה באמצעות טילים עצמאיים"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12282107-01",
     "title": "תקיפות אוקראיניות בעומק רוסיה באמצעות טילים בליסטיים ושיוט מתוצרת עצמית",
     "summary": "צבא אוקראינה תקף מפעל רכיבים אלקטרוניים צבאיים בבריאנסק ומפעל אווירי בסמולנסק תוך שימוש ראשון בטילים בליסטיים מייצור עצמי, וכן פגע במערכת פנציר באדלר ובמרכז כטב\"מים בדונצק.",
     "axis": "עומק רוסיה והשטחים הכבושים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T21:54:32+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T21:54:32+00:00",
     "last_update_at": "2026-12-28T19:17:30+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת למפעלים הצבאיים ולמערכות הנשק לא אומתה באופן בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-putin-confesses-to-missile-incursion-in-call-with-finnish-president/",
       "published_at": "2026-12-28T19:17:30+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199704-ukraine-strikes-russian-pantsirs2-system-near-adler-drone-hub-in-donetsk.html",
       "published_at": "2026-12-28T18:40:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/28/8069793/",
       "published_at": "2026-12-28T17:23:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/28/ukraine-war-briefing-strike-russia-ukrainian-made-missiles",
       "published_at": "2026-12-28T02:12:43+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cx2447z85m8do?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-27T23:05:52+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50790",
       "published_at": "2026-12-27T21:54:32+00:00"
      }
     ],
     "places": [
      {
       "name": "בריאנסק, רוסיה",
       "lat": 53.2789,
       "lon": 34.3659
      },
      {
       "name": "סמולנסק, רוסיה",
       "lat": 54.7814,
       "lon": 32.0461
      },
      {
       "name": "אדלר, רוסיה",
       "lat": 43.4254,
       "lon": 39.9237
      }
     ]
    },
    {
     "id": "UKRAINE-12282107-02",
     "title": "הודאת רוסיה בחדירת טיל שיוט למרחב האווירי של פינלנד עקב תקלה",
     "summary": "נשיא רוסיה שוחח עם נשיא פינלנד והודה כי טיל שיוט רוסי חדר למרחב האווירי הפיני בטעות בעקבות כשל טכני, והתנצל על התקרית.",
     "axis": "הזירה הבינלאומית והגבול הצפוני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T15:18:45+00:00",
     "last_update_at": "2026-12-28T19:17:30+00:00",
     "what_is_not_verified": "האם החדירה נבעה אך ורק מתקלה טכנית או שהייתה מכוונת לעבר מחסן נשק כפי שהעריכו גורמים צבאיים בפינלנד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-putin-confesses-to-missile-incursion-in-call-with-finnish-president/",
       "published_at": "2026-12-28T19:17:30+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/byqptzxmmx",
       "published_at": "2026-12-28T18:05:43+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/28/8069794/",
       "published_at": "2026-12-28T17:23:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/putin-tells-finnish-president-russian-missile-entered-its-airspace-by-mistake/",
       "published_at": "2026-12-28T16:45:20+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/28/putin-called-finnish-president-alexander-stubb-about-a-russian-missile-shot-down-in-finland-and-blamed-the-incident-on-a-technical-malfunction-helsinki-says",
       "published_at": "2026-12-28T16:09:50+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50811",
       "published_at": "2026-12-28T15:18:45+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12282107-03",
     "title": "פגיעת כטב\"ם רוסי בסמוך למקלט בעיר שוסטקה",
     "summary": "מתקפת כטב\"ם רוסית פגעה בכניסה למקלט במתקן תשתית אזרחי בעיר שוסטקה שבמחוז סומי, וגרמה למותם של אישה ושני גברים.",
     "axis": "סומי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T18:52:00+00:00",
     "last_update_at": "2026-12-28T20:12:58+00:00",
     "what_is_not_verified": "מספר הפצועים המדויק שחולצו מבין ההריסות באתר הפגיעה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/3-killed-after-russian-drone-strikes-entrance-to-shelter-in-shostka-officials-say/",
       "published_at": "2026-12-28T20:12:58+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/28/8069806/",
       "published_at": "2026-12-28T18:52:00+00:00"
      }
     ],
     "places": [
      {
       "name": "שוסטקה, מחוז סומי, אוקראינה",
       "lat": 51.8644,
       "lon": 33.4729
      }
     ]
    },
    {
     "id": "UKRAINE-12282107-04",
     "title": "עיכובים באספקת טילי יירוט מערביים ואזהרה ממתקפת טילים רוסית נרחבת",
     "summary": "נשיא אוקראינה התריע מפני עיכובים בקבלת משלוחי טילי יירוט למערכות נאסמס, במקביל להיערכות רוסית לשיגור עשרות טילים נגד תשתיות מים, אנרגיה ותחבורה.",
     "axis": "העורף האוקראיני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-28T18:42:00+00:00",
     "last_update_at": "2026-12-28T19:33:00+00:00",
     "what_is_not_verified": "המועד המדויק שבו תחל המתקפה הרוסית המתוכננת וכמות הטילים המדויקת שתיורה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199738-ukraines-defense-ministry-analyzes-how-russia-exploited-christmas-ceasefire.html",
       "published_at": "2026-12-28T19:33:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4199731-zelensky-air-defense-interceptor-deliveries-delayed-particularly-nasams-missile-shipment.html",
       "published_at": "2026-12-28T18:59:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/28/8069804/",
       "published_at": "2026-12-28T18:42:00+00:00"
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
     "id": "UKRAINE-12282107-05",
     "title": "סיכום על עסקת חילופי שבויים להשבת 700 לוחמים אוקראינים",
     "summary": "אוקראינה ורוסיה הגיעו להבנות על חילופי שבויים במסגרתם צפויים לחזור 700 שבויים אוקראינים לבתיהם לקראת השנה האזרחית החדשה.",
     "axis": "משא ומתן וערוצים דיפלומטיים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T17:16:22+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T17:16:22+00:00",
     "last_update_at": "2026-12-28T19:17:30+00:00",
     "what_is_not_verified": "זהות ומספר השבויים הרוסים שישוחררו בתמורה במסגרת העסקה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-putin-confesses-to-missile-incursion-in-call-with-finnish-president/",
       "published_at": "2026-12-28T19:17:30+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/700-ukrainian-pows-to-return-home-in-dec-30-exchange-top-negotiator-says/",
       "published_at": "2026-12-28T17:16:22+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12282107-06",
     "title": "פינוי כפוי של עשרות אזרחים על ידי כוחות רוסיים בלשון היבשה קינבורן",
     "summary": "כוחות הצבא הרוסי העבירו בכפייה כ-33 אזרחים מלשון היבשה קינבורן למתקן ביטחוני לשם חקירות, בעקבות מבצע סיוע הומניטרי אוקראיני שבוצע באמצעות רחפנים.",
     "axis": "מיקולאייב והדרום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-28T18:10:00+00:00",
     "last_update_at": "2026-12-28T18:10:00+00:00",
     "what_is_not_verified": "הדיווחים שלפיהם האזרחים שהועברו הוכו על ידי הכוחות הרוסיים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/28/8069802/",
       "published_at": "2026-12-28T18:10:00+00:00"
      }
     ],
     "places": [
      {
       "name": "לשון היבשה קינבורן, מחוז מיקולאייב, אוקראינה",
       "lat": 46.5503,
       "lon": 31.5377
      }
     ]
    },
    {
     "id": "UKRAINE-12282107-07",
     "title": "שיבושי תקשורת לוויינית ותגבור מערכי הגנה בחזית זפוריז'יה",
     "summary": "באוקראינה מדווחים על שיבושים ברשת סטארשילד בחזית זפוריז'יה כתוצאה מלוחמה אלקטרונית רוסית, לצד נקיטת צעדים שלטוניים לתגבור מערכי הביצור וההגנה בעיר ובסביבתה.",
     "axis": "זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-28T19:10:00+00:00",
     "last_update_at": "2026-12-28T19:17:30+00:00",
     "what_is_not_verified": "היקף ההשפעה של שיבושי הלוחמה האלקטרונית על תפקוד הכוחות בשטח.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-putin-confesses-to-missile-incursion-in-call-with-finnish-president/",
       "published_at": "2026-12-28T19:17:30+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199734-zelensky-announces-further-measures-to-bolster-zaporizhzhias-defense.html",
       "published_at": "2026-12-28T19:10:00+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    }
   ],
   "not_verified": [
    "הטענה כי חדירת טיל השיוט הרוסי לשטח פינלנד נבעה מתקלה טכנית בלבד ולא מפעולה מכוונת",
    "היקף הנפגעים והאבדות בעיירה אולשקי שנטען בדיווחי הצד הרוסי",
    "הערכת המודיעין האוקראיני בדבר מתקפה רוסית מתוכננת של כשבעים טילים על תשתיות מים ואנרגיה",
    "הדיווחים שלפיהם האזרחים שהועברו בכפייה מלשון היבשה קינבורן הוכו בידי כוחות הביטחון הרוסיים"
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
     "value": 1.0677,
     "unit": "USD",
     "change_pct": -0.17,
     "source_id": "src_ecb",
     "as_of": "2026-12-28T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "השגת יעדי המבצע הצבאי ושחרור שטחים נוספים",
      "מניעת הסלמה ישירה וחיכוך מכוון עם מדינות ברית נאט\"ו"
     ],
     "inferred": [
      "פגיעה מסיבית במערך האנרגיה, התחבורה והמים של אוקראינה לשבירת כושר העמידה האזרחי והצבאי",
      "שיבוש מערכות השליטה והתקשורת הלוויינית של צבא אוקראינה בחזית הלחימה",
      "הידוק השליטה באוכלוסייה האזרחית בשטחים הכבושים ומניעת שיתוף פעולה עם קייב"
     ],
     "forecast": [
      "שיגור מטחי טילים וכטב\"מים כבדים לעבר מטרות תשתית ברחבי אוקראינה בתום תקופת הפסקת האש",
      "המשך הפעלת מאמצי לוחמה אלקטרונית אינטנסיביים לאורך גזרת זפוריז'יה"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "הכנסת טילים בליסטיים מתוצרת מקומית לשימוש מבצעי שוטף",
      "האצת קבלת טילי יירוט מערביים עבור מערכות ההגנה האווירית",
      "השבת מאות לוחמים ושבויים במסגרת עסקאות חילופין"
     ],
     "inferred": [
      "פגיעה בתעשייה הביטחונית הרוסית הרחק מקו החזית כדי להפחית את יכולת ההתחמשות של מוסקבה",
      "הפעלת לחץ דיפלומטי על ארצות הברית ואירופה להתמודדות עם חידוש גלי התקיפה הרוסיים",
      "ביצור מרחב זפוריז'יה למניעת הבקעה רוסית באזור הדרום"
     ],
     "forecast": [
      "הגברת קצב התקיפות בעומק שטח רוסיה באמצעות חימוש בליסטי ושיוט מייצור עצמי",
      "מימוש עסקת חילופי השבויים לשחרור מאות לוחמים בימים הקרובים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cx2447z85m8do?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-28T21:07:52+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/28/ukraine-war-briefing-strike-russia-ukrainian-made-missiles",
     "accessed_at": "2026-12-28T21:07:52+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/ukraine-war-latest-putin-confesses-to-missile-incursion-in-call-with-finnish-president/",
     "accessed_at": "2026-12-28T21:07:52+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/28/putin-called-finnish-president-alexander-stubb-about-a-russian-missile-shot-down-in-finland-and-blamed-the-incident-on-a-technical-malfunction-helsinki-says",
     "accessed_at": "2026-12-28T21:07:52+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/28/8069802/",
     "accessed_at": "2026-12-28T21:07:52+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50811",
     "accessed_at": "2026-12-28T21:07:52+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4199734-zelensky-announces-further-measures-to-bolster-zaporizhzhias-defense.html",
     "accessed_at": "2026-12-28T21:07:52+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/byqptzxmmx",
     "accessed_at": "2026-12-28T21:07:52+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-28T07:38:05+00:00",
  "changes": {
   "UKRAINE-12282107-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "זליגת חימושים וחדירת כטב\"מים וטילים רוסיים למרחב האווירי של מדינות אירופה",
    "score": 1.0
   },
   "UKRAINE-12282107-02": {
    "kind": "new"
   },
   "UKRAINE-12282107-03": {
    "kind": "new"
   },
   "UKRAINE-12282107-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתקפת כטב\"מים רוסית נרחבת על אוקראינה ופגיעות בקייב ובאזורים נוספים",
    "score": 1.0
   },
   "UKRAINE-12282107-05": {
    "kind": "new"
   },
   "UKRAINE-12282107-06": {
    "kind": "new"
   },
   "UKRAINE-12282107-07": {
    "kind": "possible",
    "prev": "תקיפות רוסיות קטלניות על מטרות אזרחיות ותשתיות בזפוריז'יה, מיקולאייב וווהלין",
    "score": 0.633
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-28T2122__north-202612282122.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-28T21:22:04+00:00",
   "window": {
    "from": "2026-12-27T21:22:04+00:00",
    "to": "2026-12-28T21:22:04+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612282122"
   },
   "summary": "הגזרה הצפונית מתאפיינת במתיחות מוגברת לצד פעילות דיפלומטית וחיכוך פנימי בלבנון. מול חיזבאללה נשמרת דריכות ביטחונית גבוהה בעקבות חיסול בכיר הארגון, ובמקביל נרשמו פיצוצים מסתוריים במעוזו בדאחייה והפגנות של תומכיו נגד כוונת ממשלת לבנון לפרקו מנשקו. בגזרה הסורית נמשכים חיכוכי ביטחון קרקעיים והפגזות ישראליות בקוניטרה, בעוד שהממשל בדמשק שולל נורמליזציה עם ישראל ומתמקד במאמצי הסדרה ביטחונית ותיאום אזורי עם טורקיה, מצרים וסעודיה.",
   "fronts": [
    {
     "name": "חזית ישראל - לבנון (חיזבאללה)",
     "status": "דריכות וכוננות שיא בישראל לאחר חיסול בכיר בארגון; חוסר ודאות סביב פיצוצים בדאחייה."
    },
    {
     "name": "החזית הפנים-לבנונית (ממשלת לבנון מול חיזבאללה)",
     "status": "עימות פוליטי ואזרחי הכולל חסימות צירים ונמלי תעופה במחאה על כוונות פירוק נשק הארגון."
    },
    {
     "name": "חזית ישראל - סוריה (דרום סוריה / רמת הגולן)",
     "status": "פעילות צבאית הכוללת נוכחות בכוחות מוגברים, הפגזות ארטילריות ישראליות ומתיחות ביטחונית מקומית."
    },
    {
     "name": "הציר הדיפלומטי סוריה - מדינות האזור וטורקיה",
     "status": "מגעים מדיניים ושיחות תיאום ביטחוני ואזורי מול טורקיה, סעודיה ומצרים, לצד דחיית נורמליזציה עם ישראל."
    }
   ],
   "events": [
    {
     "id": "NORTH-12282122-01",
     "title": "פיצוצים במבנה בדאחייה של ביירות והכחשה ישראלית למעורבות",
     "summary": "סדרת פיצוצים ושריפה אירעו בשכונת אל-מאדי בדאחייה בדרום ביירות. בעוד שחיזבאללה טען כי מדובר בשריפה במפעל נעליים כתוצאה מתגובה כימית של חומרים מדללים, דיווחים אחרים ייחסו את האירוע למחסן אמצעי לחימה של הארגון שבו נהרגו ארבעה פעילים, או לחשד לפעולת חבלה של המוסד הישראלי. צה\"ל הכחיש שביצע תקיפה אווירית באזור.",
     "axis": "ישראל - לבנון / חיזבאללה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T23:44:52+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T23:44:52+00:00",
     "last_update_at": "2026-12-28T20:32:36+00:00",
     "what_is_not_verified": "סיבת הפיצוץ המדויקת אינה מאומתת - האם מדובר בתאונה במפעל, פיצוץ מחסן אמל\"ח או חבלה מכוונת; מספר הנפגעים אינו מאומת לחלוטין.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50820",
       "published_at": "2026-12-28T20:32:36+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22162504",
       "published_at": "2026-12-28T19:29:38+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136070",
       "published_at": "2026-12-28T18:01:44+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95506",
       "published_at": "2026-12-28T15:02:48+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/israel-military-denies-strikes-caused-large-fire-near-beirut",
       "published_at": "2026-12-28T13:46:29+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "or_unknown_origin",
       "url": "https://israel-alma.org/the-explosions-in-the-al-madi-neighborhood-of-beiruts-dahieh-a-shoe-factory-malfunction-or-the-exposure-of-concealed-hezbollah-military-infrastructure/",
       "published_at": "2026-12-28T12:58:47+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136036",
       "published_at": "2026-12-28T09:51:09+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261228-live-explosions-in-south-beirut-caused-by-factory-chemical-reaction-hezbollah-says",
       "published_at": "2026-12-28T03:33:01+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383968105",
       "published_at": "2026-12-27T23:44:52+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12282122-02",
     "title": "חסימות צירים בביירות על ידי תומכי חיזבאללה",
     "summary": "מפגינים תומכי חיזבאללה חסמו צירים מרכזיים בביירות, בהם גשר הרינג, ציר סלים סלאם וכבישים המובילים לשדה התעופה, במחאה על החלטות הממשלה הלבנונית שנועדו להביא לפירוק נשק הארגון.",
     "axis": "פנים-לבנון / חיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-28T17:52:07+00:00",
     "last_update_at": "2026-12-28T19:14:57+00:00",
     "what_is_not_verified": "היקף ההפגנות המדויק ומשך החסימות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_af60a131b4d37daf",
       "url": "https://www.newarab.com/news/syria-lebanon-agree-airport-backup-plan-if-beirut-disrupted",
       "published_at": "2026-12-28T19:14:57+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_af60a131b4d37daf",
       "url": "https://english.almanar.com.lb/article/168967/",
       "published_at": "2026-12-28T19:00:19+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_dfaa2fd16e6275d9",
       "url": "https://english.almanar.com.lb/article/168937/",
       "published_at": "2026-12-28T17:52:07+00:00"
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
     "id": "NORTH-12282122-03",
     "title": "הסכם תעופה לחירום בין סוריה ללבנון",
     "summary": "ראש רשות התעופה האזרחית של סוריה הודיע על השגת הסכם עם לבנון המאפשר שימוש בנמל התעופה הבינלאומי בדמשק כחלופה במקרי חירום שבהם תופרע הפעילות בנמל התעופה בביירות.",
     "axis": "סוריה - לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T19:14:57+00:00",
     "last_update_at": "2026-12-28T19:14:57+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/syria-lebanon-agree-airport-backup-plan-if-beirut-disrupted",
       "published_at": "2026-12-28T19:14:57+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      },
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-12282122-04",
     "title": "הפגזות ארטילריה וטנקים של צה\"ל בקוניטרה",
     "summary": "תושבים בכפר מזרעת אל-פטיאן בדרום מחוז קוניטרה בסוריה דיווחו על הפגזות כבדות של טנקים וארטילריה ישראליים בליל ה-27 בדצמבר, אשר גרמו להרס שני בתים, לפציעת אזרח ולנזק לרכוש.",
     "axis": "ישראל - סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T02:30:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T20:23:43+00:00",
     "last_update_at": "2026-12-28T20:23:43+00:00",
     "what_is_not_verified": "האם חוסל חמוש במרחב כפי שנטען בהודעה הישראלית שהוזכרה בעדויות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/quneitra-residents-recount-israeli-shelling-of-their-village/",
       "published_at": "2026-12-28T20:23:43+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12282122-05",
     "title": "הצהרת שר החוץ הסורי לגבי היחסים עם ישראל",
     "summary": "שר החוץ הסורי אסעד א-שייבאני הבהיר במסיבת עיתונאים בדמשק כי סוריה רחוקה מלהצטרף להסכמי אברהם או לנרמל יחסים עם ישראל, וכי השיחות מתמקדות בהחייאת הסכם הפרדת הכוחות מ-1974 והסדרי ביטחון.",
     "axis": "ישראל - סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T17:30:12+00:00",
     "last_update_at": "2026-12-28T20:31:27+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_e9165f7e49c35ea4",
       "url": "https://www.ynet.co.il/news/article/rkiriakz7e",
       "published_at": "2026-12-28T20:31:27+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_e9165f7e49c35ea4",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-seeks-hold-syria-israel-talks-next-month-israeli-media-reports",
       "published_at": "2026-12-28T18:58:46+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_e9165f7e49c35ea4",
       "url": "https://www.newarab.com/news/syria-says-nowhere-near-normalisation-israel",
       "published_at": "2026-12-28T17:30:12+00:00"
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
     "id": "NORTH-12282122-06",
     "title": "שיחות שרי החוץ של סעודיה עם שרי החוץ של סוריה וטורקיה",
     "summary": "שר החוץ הסעודי שוחח בטלפון בנפרד עם שר החוץ הסורי ועם שר החוץ הטורקי אודות ההתפתחויות האזוריות, הביטחון והיציבות, והדגיש את חשיבות התיאום הדיפלומטי.",
     "axis": "סוריה - טורקיה - סעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T19:38:23+00:00",
     "last_update_at": "2026-12-28T20:49:32+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-foreign-minster-discusses-regional-developments-syrian-turkish",
       "published_at": "2026-12-28T20:49:32+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/turkiye/turkish-saudi-foreign-ministers-discuss-regional-developments-over-phone/4173993",
       "published_at": "2026-12-28T19:38:23+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12282122-07",
     "title": "דריכות בישראל בעקבות חיסול רמטכ\"ל חיזבאללה",
     "summary": "בישראל נשמרת כוננות ודריכות בגזרה הצפונית לאחר חיסול רמטכ\"ל חיזבאללה, מוחמד עלי שרף (חאג' אבו עיסא), אף שעל פי ההערכות הארגון מורתע מתגובה נרחבת אך עשוי להגיב באופן מדוד.",
     "axis": "ישראל - לבנון / חיזבאללה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-27T20:06:04+00:00",
     "last_update_at": "2026-12-28T20:21:11+00:00",
     "what_is_not_verified": "כוונות התגובה המדויקות של חיזבאללה.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/s11t0mlgqx",
       "published_at": "2026-12-28T20:21:11+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/168927/",
       "published_at": "2026-12-28T17:32:17+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95502",
       "published_at": "2026-12-27T20:49:16+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95501",
       "published_at": "2026-12-27T20:06:04+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "גורם הפיצוץ המדויק במבנה בשכונת אל-מאדי בדאחייה (מפעל נעליים, מחסן אמל\"ח של חיזבאללה, או פעולת חבלה ישראלית).",
    "טענת מקורות לבנוניים על תקיפה ישראלית אווירית בדאחייה שהוכחשה רשמית על ידי צה\"ל.",
    "הדיווח על מותם של ארבעה פעילי חיזבאללה בפיצוץ בביירות.",
    "הטענה הישראלית בדבר הימצאות חמוש שנהרג טרם ההפגזה במזרעת אל-פטיאן בקוניטרה.",
    "אופי והיקף התגובה הצבאית הצפויה מצד חיזבאללה לחיסול מפקדו הצבאי."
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
     "value": 3.3249,
     "unit": "ILS",
     "change_pct": 0.67,
     "source_id": "src_ecb",
     "as_of": "2026-12-28T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חיזבאללה",
     "declared": [
      "המשך הגנה על נשק הארגון ככוח התנגדות ומחאה נגד החלטות ממשלת לבנון לפריקת נשקו.",
      "הצגת הפיצוצים במעוזו כתאונה אזרחית במפעל תעשייתי כדי להימנע מהודאה בחדירה ביטחונית או פגיעה באמל\"ח."
     ],
     "inferred": [
      "שמירה על מאזן הרתעה זהיר מול ישראל ללא היגררות לעימות כולל לאחר הפגיעה בצמרתו הצבאית.",
      "הפעלת לחץ אזרחי ושיבוש תשתיות בלבנון לסיכול מהלכים ממשלתיים לפירוק נשקו."
     ],
     "forecast": [
      "המשך שיבושי התנועה במרחב ביירות תוך הימנעות מהסלמה רחבה מול ישראל, תוך חיפוש אחר תגובה מוגבלת או עקיפה לחיסול מפקדו."
     ]
    },
    {
     "actor": "סוריה",
     "declared": [
      "שלילה מוחלטת של הצטרפות להסכמי נורמליזציה או להסכמי אברהם עם ישראל.",
      "דרישה לנסיגה ישראלית משטחי סוריה והחייאת הסכם הפרדת הכוחות משנת 1974."
     ],
     "inferred": [
      "שאיפה ללגיטימציה בינלאומית ושיקום כלכלי באמצעות הידוק קשרים עם מדינות ערב וטורקיה ורתימת ארה\"ב להקלת סנקציות.",
      "מניעת חיכוך צבאי ישיר עם ישראל בדרום המדינה תוך הכנת חלופות תעופתיות ותשתיתיות לשעת חירום מול לבנון."
     ],
     "forecast": [
      "המשך שיחות ביטחוניות עקיפות או ישירות בתיווך אמריקאי על הסדרי ביטחון בגולן, ללא הכרה רשמית או כינון יחסים דיפלומטיים עם ישראל."
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הכחשת פעילות תקיפה בביירות בליל ה-28 בדצמבר.",
      "שמירה על אזור חיץ ומרחב ביטחוני בדרום סוריה לסיכול התבססות איומים."
     ],
     "inferred": [
      "המשך סיכול ממוקד ופגיעה בבכירי חיזבאללה תוך שימור מודיעין מדויק ומניעת שיקום יכולותיו הצבאיות.",
      "הפעלת לחץ צבאי נקודתי בדרום סוריה לשימור חופש הפעולה והגנה על מרחב הגבול."
     ],
     "forecast": [
      "שמירה על כוננות גבוהה בגבול הצפון ומוכנות לסיכול איומים מידיים בדרום סוריה, תוך בחינת התפתחויות השיחות המדיניות מול דמשק."
     ]
    },
    {
     "actor": "טורקיה",
     "declared": [
      "קריאה לתיאום דיפלומטי ולהגברת היציבות האזורית בשיחות עם שרי החוץ של סוריה וסעודיה."
     ],
     "inferred": [
      "שאיפה להרחבת ההשפעה המדינית והביטחונית בסוריה ולמניעת יציאה מאיזון בעקבות מעורבות מעצמות או שינויים בשלטון בדמשק."
     ],
     "forecast": [
      "העמקת המעורבות הדיפלומטית בסוריה ובמגעים אזוריים במטרה להבטיח את האינטרסים הביטחוניים הטורקיים."
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/the-explosions-in-the-al-madi-neighborhood-of-beiruts-dahieh-a-shoe-factory-malfunction-or-the-exposure-of-concealed-hezbollah-military-infrastructure/",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/168927/",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/israel-military-denies-strikes-caused-large-fire-near-beirut",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/turkiye/turkish-saudi-foreign-ministers-discuss-regional-developments-over-phone/4173993",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/quneitra-residents-recount-israeli-shelling-of-their-village/",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261228-live-explosions-in-south-beirut-caused-by-factory-chemical-reaction-hezbollah-says",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22162504",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-foreign-minster-discusses-regional-developments-syrian-turkish",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syria-says-nowhere-near-normalisation-israel",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136036",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50820",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95501",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383968105",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/s11t0mlgqx",
     "accessed_at": "2026-12-28T21:22:04+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-28T07:52:28+00:00",
  "changes": {
   "NORTH-12282122-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פיצוצים בדאחייה של ביירות שהתבררו כתאונה במפעל",
    "score": 0.65
   },
   "NORTH-12282122-02": {
    "kind": "new"
   },
   "NORTH-12282122-03": {
    "kind": "new"
   },
   "NORTH-12282122-04": {
    "kind": "new"
   },
   "NORTH-12282122-05": {
    "kind": "new"
   },
   "NORTH-12282122-06": {
    "kind": "new"
   },
   "NORTH-12282122-07": {
    "kind": "same",
    "from": "verified",
    "to": "assessment",
    "prev": "חיסול רמטכ\"ל חיזבאללה בלאל אבו עיסא",
    "score": 0.65
   }
  }
 }
};
