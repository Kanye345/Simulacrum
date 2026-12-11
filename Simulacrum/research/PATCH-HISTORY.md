# Patch history: damage-relevant changes, Vanilla to Hotfix 45.0.1

Built 2026-12-10 for the calculation audit (see `CALCULATION-AUDIT.md`). Source: the wiki's `Module:Version/data` (revision of 2026-12-09) and the 39 patch-note pages its links point to, read as raw wikitext on 2026-12-10.

## How this was made

1. `Module:Version/data` lists 1,571 entries. The "TBA" placeholder was dropped, leaving **1570 versions** from 2012-10-25 (Vanilla) to 2026-12-09 (Hotfix 45.0.1). They are sorted by Date, then Timestamp.
2. The 42 page names in the version links resolve to 39 pages; three are redirects (`Update 43`, `Update 44`, `Update 45: Warframe: Tau`). Each page was split into its `{{update}}` sections.
   - Each section was matched to a version by update number and forum link.
   - The wiki merges some hotfixes into one section ("44.1.4 + 4.1", "36.1.6 + 36.1.6.1", "30.7.1 + 30.7.1.1", "40.0.5 + 40.0.5.1", "44.1.2 + 2.1"); those versions share their section.
   - Two versions have no notes on their page: **Hotfix 7.6.1** (2013-04-01) and **Hotfix 29.6.7.1** (2021-01-14).
3. A perl filter kept the lines that mention a damage-related term, plus their parent bullet and section header, for every version: 22,462 lines from 1,191 versions. Those lines were reviewed in 11 date ranges.
   - Every change that moves a number a damage calculator computes was kept, and rewritten in our own words.
   - Each kept change was tagged by mechanic and marked when it changes a general rule.
   - Sampled rows were checked against the raw notes, and the Update 45 rows were completed by hand from the full notes.
4. **Limits.**
   - The keyword filter drops lines with no damage term. Unnamed weapon lists in a few big updates (7.x Weapon Balance, 26.0 Melee Phase 2, 34.0 base stats, 35.0 archgun list) are summarised as one row.
   - Update 45's Impact, Puncture and Slash mod values sit in collapsed spoilers of the official notes. The wiki patch page has only "Reveal hidden contents" there, so the new values are not in this history.

## Summary

- Versions: **1570**. Versions with at least one damage-relevant change: **722**.
- Damage-relevant changes: **2136**. General rule changes among them: **172**.
- Newest version on the wiki: Hotfix 45.0.1 (2026-12-09). The official patch-notes list on warframe.com (checked 2026-12-10) also ends at "Tau: Hotfix 45.0.1", so **no newer hotfix is missing**. The forum index itself sits behind a Cloudflare check that was not passed.

## Part A. Every version

Damage-relevant = at least one row in Part B. "no notes" = the wiki page has no section for it.

| # | Date | Version | Wiki | Forum | Damage-relevant |
|---|---|---|---|---|---|
| 1 | 2012-10-25 | Vanilla | [Closed Beta Updates#Vanilla](https://wiki.warframe.com/w/Closed_Beta_Updates#Vanilla) | [forum](https://web.archive.org/web/20121105042200/http://warframe.com/) | no |
| 2 | 2012-10-26 | Update 1 | [Closed Beta Updates#Update 1](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_1) | [forum](https://forums.warframe.com/topic/228-update-1-is-here/) | no |
| 3 | 2012-10-29 | Update 2 | [Closed Beta Updates#Update 2](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_2) | [forum](https://forums.warframe.com/topic/399-update-2-is-here/) | yes |
| 4 | 2012-10-30 | Update 3 | [Closed Beta Updates#Update 3](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_3) | [forum](https://forums.warframe.com/topic/429-update-3-is-here/) | yes |
| 5 | 2012-11-02 | Update 4 | [Closed Beta Updates#Update 4](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_4) | [forum](https://forums.warframe.com/topic/470-update-4-is-here/) | yes |
| 6 | 2012-12-18 | Update 5.0 | [Closed Beta Updates#Update 5.0](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_5.0) | [forum](https://forums.warframe.com/topic/613-update-5-is-here/) | yes |
| 7 | 2012-12-18 | Hotfix 5.0.1 | [Closed Beta Updates#Hotfix 5.0.1](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_5.0.1) | [forum](https://forums.warframe.com/index.php?/topic/613-update-5-is-here/) | no |
| 8 | 2012-12-27 | Hotfix 5.0.5 | [Closed Beta Updates#Hotfix 5.0.5](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_5.0.5) | [forum](https://forums.warframe.com/topic/613-update-5-is-here/page/3/#comment-5977) | no |
| 9 | 2013-01-02 | Update 5.1 | [Closed Beta Updates#Update 5.1](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_5.1) | [forum](https://forums.warframe.com/topic/613-update-5-is-here/page/3/#comment-7608) | no |
| 10 | 2013-01-04 | Update 5.2 | [Closed Beta Updates#Update 5.2](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_5.2) | [forum](https://forums.warframe.com/topic/613-update-5-is-here/page/4/#comment-8855) | no |
| 11 | 2013-01-10 | Update 5.3 | [Closed Beta Updates#Update 5.3](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_5.3) | [forum](https://forums.warframe.com/topic/2803-update-53-blazing-embers/) | yes |
| 12 | 2013-01-14 | Update 5.4 | [Closed Beta Updates#Update 5.4](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_5.4) | [forum](https://forums.warframe.com/topic/4030-update-54-hammer-time-preview/) | yes |
| 13 | 2013-01-18 | Hotfix 5.4.1 | [Closed Beta Updates#Hotfix 5.4.1](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_5.4.1) | [forum](https://forums.warframe.com/topic/5233-54-hotfixes/) | yes |
| 14 | 2013-01-18 | Hotfix 5.4.1.5 | [Closed Beta Updates#Hotfix 5.4.1.5](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_5.4.1.5) | [forum](https://forums.warframe.com/topic/5233-54-hotfixes/) | yes |
| 15 | 2013-01-23 | Hotfix 5.4.2 | [Closed Beta Updates#Hotfix 5.4.2](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_5.4.2) | [forum](https://forums.warframe.com/topic/6414-hotfix-542-fixin-for-fixes/) | yes |
| 16 | 2013-01-23 | Hotfix 5.4.3 | [Closed Beta Updates#Hotfix 5.4.3](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_5.4.3) | [forum](https://forums.warframe.com/topic/5233-54-hotfixes/) | no |
| 17 | 2013-01-29 | Update 6.0 | [Closed Beta Updates#Update 6.0](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_6.0) | [forum](https://forums.warframe.com/topic/7485-update-6-new-stompin%E2%80%99-grounds/) | no |
| 18 | 2013-01-30 | Update 6.1 | [Closed Beta Updates#Update 6.1](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_6.1) | [forum](https://forums.warframe.com/topic/7727-update-6-hotfixes/) | no |
| 19 | 2013-01-31 | Hotfix 6.1.1 | [Closed Beta Updates#Hotfix 6.1.1](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.1.1) | [forum](https://forums.warframe.com/topic/7727-update-6-hotfixes/) | no |
| 20 | 2013-02-05 | Hotfix 6.1.2 | [Closed Beta Updates#Hotfix 6.1.2](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.1.2) | [forum](https://forums.warframe.com/topic/7727-update-6-hotfixes/) | yes |
| 21 | 2013-02-05 | Hotfix 6.1.3 | [Closed Beta Updates#Hotfix 6.1.3](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.1.3) | [forum](https://forums.warframe.com/topic/7727-update-6-hotfixes/) | no |
| 22 | 2013-02-08 | Update 6.2 | [Closed Beta Updates#Update 6.2](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_6.2) | [forum](https://forums.warframe.com/topic/9532-update-6-hotfix-62/) | yes |
| 23 | 2013-02-12 | Hotfix 6.2.3 | [Closed Beta Updates#Hotfix 6.2.3](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.2.3) | [forum](https://forums.warframe.com/topic/9532-update-6-hotfix-62/) | no |
| 24 | 2013-02-14 | Update 6.3 | [Closed Beta Updates#Update 6.3](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_6.3) | [forum](https://forums.warframe.com/topic/10762-update-63-hotfixes/) | no |
| 25 | 2013-02-15 | Hotfix 6.3.1 | [Closed Beta Updates#Hotfix 6.3.1](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.3.1) | [forum](https://forums.warframe.com/topic/10762-update-63-hotfixes/) | yes |
| 26 | 2013-02-15 | Hotfix 6.3.2 | [Closed Beta Updates#Hotfix 6.3.2](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.3.2) | [forum](https://forums.warframe.com/topic/10762-update-63-hotfixes/) | no |
| 27 | 2013-02-15 | Hotfix 6.3.3 | [Closed Beta Updates#Hotfix 6.3.3](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.3.3) | [forum](https://forums.warframe.com/topic/10762-update-63-hotfixes/) | no |
| 28 | 2013-02-19 | Hotfix 6.3.4 | [Closed Beta Updates#Hotfix 6.3.4](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.3.4) | [forum](https://forums.warframe.com/topic/10762-update-63-hotfixes/) | yes |
| 29 | 2013-02-22 | Update 6.4 | [Closed Beta Updates#Update 6.4](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_6.4) | [forum](https://forums.warframe.com/topic/12232-update-64-hotfixes/) | yes |
| 30 | 2013-02-22 | Hotfix 6.4.1 | [Closed Beta Updates#Hotfix 6.4.1](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.4.1) | [forum](https://forums.warframe.com/topic/12232-update-64-hotfixes/page/4/?tab=comments#comment-101407) | no |
| 31 | 2013-02-22 | Update 6.5 | [Closed Beta Updates#Update 6.5](https://wiki.warframe.com/w/Closed_Beta_Updates#Update_6.5) | [forum](https://forums.warframe.com/topic/13457-update-65-hotfixes/) | no |
| 32 | 2013-02-22 | Hotfix 6.5.1 | [Closed Beta Updates#Hotfix 6.5.1](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.5.1) | [forum](https://forums.warframe.com/topic/13457-update-65-hotfixes/) | no |
| 33 | 2013-02-22 | Hotfix 6.5.2 | [Closed Beta Updates#Hotfix 6.5.2](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.5.2) | [forum](https://forums.warframe.com/topic/13457-update-65-hotfixes/) | no |
| 34 | 2013-02-23 | Hotfix 6.4.2 | [Closed Beta Updates#Hotfix 6.4.2](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.4.2) | [forum](https://forums.warframe.com/topic/12232-update-64-hotfixes/page/9/?tab=comments#comment-103141) | no |
| 35 | 2013-03-08 | Hotfix 6.5.3 | [Closed Beta Updates#Hotfix 6.5.3](https://wiki.warframe.com/w/Closed_Beta_Updates#Hotfix_6.5.3) | [forum](https://forums.warframe.com/topic/13457-update-65-hotfixes/) | no |
| 36 | 2013-03-18 | Update 7.0 | [Update 7#Update 7](https://wiki.warframe.com/w/Update_7#Update_7) | [forum](https://forums.warframe.com/topic/15533-update-7-stormbringer/) | no |
| 37 | 2013-03-19 | Update 7.1 | [Update 7#Update 7.1](https://wiki.warframe.com/w/Update_7#Update_7.1) | [forum](https://forums.warframe.com/topic/16058-update-71-hot-fixes/) | no |
| 38 | 2013-03-22 | Update 7.2 | [Update 7#Update 7.2](https://wiki.warframe.com/w/Update_7#Update_7.2) | [forum](https://forums.warframe.com/topic/17320-update-72-hot-fixes/) | no |
| 39 | 2013-03-22 | Update 7.x Weapon Balance | [Update 7#Update 7.x Weapon Balance](https://wiki.warframe.com/w/Update_7#Update_7.x_Weapon_Balance) | [forum](https://forums.warframe.com/topic/17356-update-7x-weapon-balance-notes/) | yes |
| 40 | 2013-03-25 | Update 7.3 | [Update 7#Update 7.3](https://wiki.warframe.com/w/Update_7#Update_7.3) | [forum](https://forums.warframe.com/topic/18186-update-73-hot-fixes/) | no |
| 41 | 2013-03-27 | Update 7.4 | [Update 7#Update 7.4](https://wiki.warframe.com/w/Update_7#Update_7.4) | [forum](https://forums.warframe.com/topic/18910-update-74-hot-fixes/) | no |
| 42 | 2013-03-28 | Update 7.5 | [Update 7#Update 7.5](https://wiki.warframe.com/w/Update_7#Update_7.5) | [forum](https://forums.warframe.com/topic/19537-update-75-easter-and-hotfixes/) | yes |
| 43 | 2013-04-01 | Update 7.6 | [Update 7#Update 7.6](https://wiki.warframe.com/w/Update_7#Update_7.6) | [forum](https://forums.warframe.com/topic/21404-update-76-hotfixes/) | yes |
| 44 | 2013-04-01 | Hotfix 7.6.1 | [Update 7#Hotfix 7.6.1](https://wiki.warframe.com/w/Update_7#Hotfix_7.6.1) | [forum](https://forums.warframe.com/topic/21404-update-76-hotfixes/) | no (no notes) |
| 45 | 2013-04-03 | Update 7.7 | [Update 7#Update 7.7](https://wiki.warframe.com/w/Update_7#Update_7.7) | [forum](https://forums.warframe.com/topic/22456-update-77-hot-fixes/) | yes |
| 46 | 2013-04-04 | Hotfix 7.7.1 | [Update 7#Hotfix 7.7.1](https://wiki.warframe.com/w/Update_7#Hotfix_7.7.1) | [forum](https://forums.warframe.com/topic/23034-771-hot-fix-about-last-night/) | yes |
| 47 | 2013-04-05 | Hotfix 7.7.2 | [Update 7#Hotfix 7.7.2](https://wiki.warframe.com/w/Update_7#Hotfix_7.7.2) | [forum](https://forums.warframe.com/topic/23639-update-772-hotfixes/) | yes |
| 48 | 2013-04-12 | Hotfix 7.7.3 | [Update 7#Hotfix 7.7.3](https://wiki.warframe.com/w/Update_7#Hotfix_7.7.3) | [forum](https://forums.warframe.com/topic/27448-update-773-level-expansions-and-new-weapons/) | yes |
| 49 | 2013-04-15 | Hotfix 7.7.4 | [Update 7#Hotfix 7.7.4](https://wiki.warframe.com/w/Update_7#Hotfix_7.7.4) | [forum](https://forums.warframe.com/topic/29617-update-774-hotfixes/) | no |
| 50 | 2013-04-19 | Update 7.8 | [Update 7#Update 7.8](https://wiki.warframe.com/w/Update_7#Update_7.8) | [forum](https://forums.warframe.com/topic/31722-update-780/) | no |
| 51 | 2013-04-24 | Hotfix 7.8.1 | [Update 7#Hotfix 7.8.1](https://wiki.warframe.com/w/Update_7#Hotfix_7.8.1) | [forum](https://forums.warframe.com/topic/34366-update-781/) | no |
| 52 | 2013-04-26 | Update 7.9 | [Update 7#Update 7.9](https://wiki.warframe.com/w/Update_7#Update_7.9) | [forum](https://forums.warframe.com/topic/35529-update-790-the-glaive/) | yes |
| 53 | 2013-05-03 | Update 7.10 | [Update 7#Update 7.10](https://wiki.warframe.com/w/Update_7#Update_7.10) | [forum](https://forums.warframe.com/topic/39130-update-7100-weekend-extermination-event/) | yes |
| 54 | 2013-05-06 | Hotfix 7.10.1 | [Update 7#Hotfix 7.10.1](https://wiki.warframe.com/w/Update_7#Hotfix_7.10.1) | [forum](https://forums.warframe.com/topic/40608-hotfix-7101/) | no |
| 55 | 2013-05-08 | Hotfix 7.10.2 | [Update 7#Hotfix 7.10.2](https://wiki.warframe.com/w/Update_7#Hotfix_7.10.2) | [forum](https://forums.warframe.com/topic/41635-hotfix-7102/) | no |
| 56 | 2013-05-09 | Hotfix 7.10.3 | [Update 7#Hotfix 7.10.3](https://wiki.warframe.com/w/Update_7#Hotfix_7.10.3) | [forum](https://forums.warframe.com/topic/42229-hotfix-7103-hotfix-7104/) | no |
| 57 | 2013-05-10 | Hotfix 7.10.3.5 | [Update 7#Hotfix 7.10.3.5](https://wiki.warframe.com/w/Update_7#Hotfix_7.10.3.5) | [forum](https://forums.warframe.com/topic/42229-hotfix-7103-hotfix-7104/) | no |
| 58 | 2013-05-10 | Hotfix 7.10.4 | [Update 7#Hotfix 7.10.4](https://wiki.warframe.com/w/Update_7#Hotfix_7.10.4) | [forum](https://forums.warframe.com/topic/42229-hotfix-7103-hotfix-7104/) | no |
| 59 | 2013-05-13 | Hotfix 7.10.5 | [Update 7#Hotfix 7.10.5](https://wiki.warframe.com/w/Update_7#Hotfix_7.10.5) | [forum](https://forums.warframe.com/topic/44230-hotfix-7105-hotfix-7106-7107/) | no |
| 60 | 2013-05-14 | Hotfix 7.10.6 | [Update 7#Hotfix 7.10.6](https://wiki.warframe.com/w/Update_7#Hotfix_7.10.6) | [forum](https://forums.warframe.com/topic/44230-hotfix-7105-hotfix-7106-7107/) | no |
| 61 | 2013-05-15 | Hotfix 7.10.7 | [Update 7#Hotfix 7.10.7](https://wiki.warframe.com/w/Update_7#Hotfix_7.10.7) | [forum](https://forums.warframe.com/topic/44230-hotfix-7105-hotfix-7106-7107/) | no |
| 62 | 2013-05-17 | Update 7.11 | [Update 7#Update 7.11](https://wiki.warframe.com/w/Update_7#Update_7.11) | [forum](https://forums.warframe.com/topic/45777-update-7110-vauban/) | yes |
| 63 | 2013-05-23 | Update 8.0 | [Update 8#Update 8.0](https://wiki.warframe.com/w/Update_8#Update_8.0) | [forum](https://forums.warframe.com/topic/49101-update-8-rise-of-the-warlords/) | yes |
| 64 | 2013-05-23 | Hotfix 8.0.1 | [Update 8#Hotfix 8.0.1](https://wiki.warframe.com/w/Update_8#Hotfix_8.0.1) | [forum](https://forums.warframe.com/topic/49101-update-8-rise-of-the-warlords/) | no |
| 65 | 2013-05-24 | Hotfix 8.0.2 | [Update 8#Hotfix 8.0.2](https://wiki.warframe.com/w/Update_8#Hotfix_8.0.2) | [forum](https://forums.warframe.com/topic/49393-hotfix-802-comin-in-hot/) | no |
| 66 | 2013-05-24 | Hotfix 8.0.3 | [Update 8#Hotfix 8.0.3](https://wiki.warframe.com/w/Update_8#Hotfix_8.0.3) | [forum](https://forums.warframe.com/topic/49588-hotfix-803-some-like-it-hotter/) | no |
| 67 | 2013-05-24 | Hotfix 8.0.4 | [Update 8#Hotfix 8.0.4](https://wiki.warframe.com/w/Update_8#Hotfix_8.0.4) | [forum](https://forums.warframe.com/topic/50567-hotfix-804-hit-me-with-your-best-hotfix/) | yes |
| 68 | 2013-05-29 | Hotfix 8.0.5 | [Update 8#Hotfix 8.0.5](https://wiki.warframe.com/w/Update_8#Hotfix_8.0.5) | [forum](https://forums.warframe.com/topic/53908-805-its-getting-hotfix-in-here/) | no |
| 69 | 2013-05-29 | Hotfix 8.0.5.1 | [Update 8#Hotfix 8.0.5.1](https://wiki.warframe.com/w/Update_8#Hotfix_8.0.5.1) | [forum](https://forums.warframe.com/topic/53908-805-its-getting-hotfix-in-here/) | no |
| 70 | 2013-05-31 | Hotfix 8.0.6 | [Update 8#Hotfix 8.0.6](https://wiki.warframe.com/w/Update_8#Hotfix_8.0.6) | [forum](https://forums.warframe.com/topic/56204-hotfix-806/) | no |
| 71 | 2013-05-31 | Hotfix 8.0.6.1 | [Update 8#Hotfix 8.0.6.1](https://wiki.warframe.com/w/Update_8#Hotfix_8.0.6.1) | [forum](https://forums.warframe.com/topic/56204-hotfix-806/) | no |
| 72 | 2013-06-06 | Hotfix 8.0.7 | [Update 8#Hotfix 8.0.7](https://wiki.warframe.com/w/Update_8#Hotfix_8.0.7) | [forum](https://forums.warframe.com/topic/59853-hotfix-807/) | no |
| 73 | 2013-06-07 | Hotfix 8.0.7.1 | [Update 8#Hotfix 8.0.7.1](https://wiki.warframe.com/w/Update_8#Hotfix_8.0.7.1) | [forum](https://forums.warframe.com/topic/60106-hotfix-8071/) | yes |
| 74 | 2013-06-07 | Update 8.1 | [Update 8#Update 8.1](https://wiki.warframe.com/w/Update_8#Update_8.1) | [forum](https://forums.warframe.com/topic/60679-hotfix-810/) | yes |
| 75 | 2013-06-10 | Hotfix 8.1.1 | [Update 8#Hotfix 8.1.1](https://wiki.warframe.com/w/Update_8#Hotfix_8.1.1) | [forum](https://forums.warframe.com/topic/62817-hotfix-811/) | no |
| 76 | 2013-06-13 | Hotfix 8.1.2 | [Update 8#Hotfix 8.1.2](https://wiki.warframe.com/w/Update_8#Hotfix_8.1.2) | [forum](https://forums.warframe.com/topic/64338-hotfix-812/) | no |
| 77 | 2013-06-19 | Hotfix 8.1.3 | [Update 8#Hotfix 8.1.3](https://wiki.warframe.com/w/Update_8#Hotfix_8.1.3) | [forum](https://forums.warframe.com/topic/66795-hotfix-813/) | no |
| 78 | 2013-06-21 | Hotfix 8.1.4 | [Update 8#Hotfix 8.1.4](https://wiki.warframe.com/w/Update_8#Hotfix_8.1.4) | [forum](https://forums.warframe.com/topic/67864-hotfix-814/) | no |
| 79 | 2013-06-21 | Hotfix 8.1.5 | [Update 8#Hotfix 8.1.5](https://wiki.warframe.com/w/Update_8#Hotfix_8.1.5) | [forum](https://forums.warframe.com/topic/68042-hotfix-815/) | no |
| 80 | 2013-06-24 | Hotfix 8.1.6 | [Update 8#Hotfix 8.1.6](https://wiki.warframe.com/w/Update_8#Hotfix_8.1.6) | [forum](https://forums.warframe.com/topic/69308-hotfix-816/) | no |
| 81 | 2013-06-26 | Hotfix 8.1.7 | [Update 8#Hotfix 8.1.7](https://wiki.warframe.com/w/Update_8#Hotfix_8.1.7) | [forum](https://forums.warframe.com/topic/70155-hotfix-817-chat-optimizations-and-more/) | no |
| 82 | 2013-06-28 | Update 8.2 | [Update 8#Update 8.2](https://wiki.warframe.com/w/Update_8#Update_8.2) | [forum](https://forums.warframe.com/topic/70880-hotfix-82-tenno-reinforcement/) | yes |
| 83 | 2013-07-03 | Hotfix 8.2.1 | [Update 8#Hotfix 8.2.1](https://wiki.warframe.com/w/Update_8#Hotfix_8.2.1) | [forum](https://forums.warframe.com/topic/72746-hotfix-821/) | no |
| 84 | 2013-07-04 | Update 8.3 | [Update 8#Update 8.3](https://wiki.warframe.com/w/Update_8#Update_8.3) | [forum](https://forums.warframe.com/topic/73282-hotfix-83/) | yes |
| 85 | 2013-07-05 | Hotfix 8.3.1 | [Update 8#Hotfix 8.3.1](https://wiki.warframe.com/w/Update_8#Hotfix_8.3.1) | [forum](https://forums.warframe.com/topic/74108-hotfix-831/) | yes |
| 86 | 2013-07-08 | Hotfix 8.3.2 | [Update 8#Hotfix 8.3.2](https://wiki.warframe.com/w/Update_8#Hotfix_8.3.2) | [forum](https://forums.warframe.com/topic/75604-hotfix-832/) | yes |
| 87 | 2013-07-09 | Hotfix 8.3.3 | [Update 8#Hotfix 8.3.3](https://wiki.warframe.com/w/Update_8#Hotfix_8.3.3) | [forum](https://forums.warframe.com/topic/76141-hotfix-833/) | no |
| 88 | 2013-07-13 | Update 9.0 | [Update 9#Update 9.0](https://wiki.warframe.com/w/Update_9#Update_9.0) | [forum](https://forums.warframe.com/topic/77575-update-9-vors-revenge/) | yes |
| 89 | 2013-07-14 | Update 9.1 | [Update 9#Update 9.1](https://wiki.warframe.com/w/Update_9#Update_9.1) | [forum](https://forums.warframe.com/topic/78040-hotfix-91/) | no |
| 90 | 2013-07-15 | Hotfix 9.1.1 | [Update 9#Hotfix 9.1.1](https://wiki.warframe.com/w/Update_9#Hotfix_9.1.1) | [forum](https://forums.warframe.com/topic/80292-hotfix-911/) | yes |
| 91 | 2013-07-15 | Hotfix 9.1.2 | [Update 9#Hotfix 9.1.2](https://wiki.warframe.com/w/Update_9#Hotfix_9.1.2) | [forum](https://forums.warframe.com/topic/80366-hotfix-912/) | no |
| 92 | 2013-07-15 | Hotfix 9.1.3 | [Update 9#Hotfix 9.1.3](https://wiki.warframe.com/w/Update_9#Hotfix_9.1.3) | [forum](https://forums.warframe.com/topic/80449-hotfix-913/) | no |
| 93 | 2013-07-16 | Hotfix 9.1.4 | [Update 9#Hotfix 9.1.4](https://wiki.warframe.com/w/Update_9#Hotfix_9.1.4) | [forum](https://forums.warframe.com/topic/81068-hotfix-914/) | yes |
| 94 | 2013-07-17 | Hotfix 9.1.5 | [Update 9#Hotfix 9.1.5](https://wiki.warframe.com/w/Update_9#Hotfix_9.1.5) | [forum](https://forums.warframe.com/topic/81860-hotfix-915/) | no |
| 95 | 2013-07-19 | Update 9.2 | [Update 9#Update 9.2](https://wiki.warframe.com/w/Update_9#Update_9.2) | [forum](https://forums.warframe.com/topic/83114-hotfix-920/) | yes |
| 96 | 2013-07-20 | Hotfix 9.2.1 | [Update 9#Hotfix 9.2.1](https://wiki.warframe.com/w/Update_9#Hotfix_9.2.1) | [forum](https://forums.warframe.com/topic/83179-hotfix-921/) | no |
| 97 | 2013-07-24 | Hotfix 9.2.2 | [Update 9#Hotfix 9.2.2](https://wiki.warframe.com/w/Update_9#Hotfix_9.2.2) | [forum](https://forums.warframe.com/topic/85484-hotfix-922/) | no |
| 98 | 2013-07-26 | Update 9.3 | [Update 9#Update 9.3](https://wiki.warframe.com/w/Update_9#Update_9.3) | [forum](https://forums.warframe.com/topic/86462-hotfix-93/) | yes |
| 99 | 2013-07-26 | Hotfix 9.3.1 | [Update 9#Hotfix 9.3.1](https://wiki.warframe.com/w/Update_9#Hotfix_9.3.1) | [forum](https://forums.warframe.com/topic/86627-hotfix-931/) | no |
| 100 | 2013-07-26 | Hotfix 9.3.2 | [Update 9#Hotfix 9.3.2](https://wiki.warframe.com/w/Update_9#Hotfix_9.3.2) | [forum](https://forums.warframe.com/topic/86723-hotfix-932/) | yes |
| 101 | 2013-07-29 | Hotfix 9.3.3 | [Update 9#Hotfix 9.3.3](https://wiki.warframe.com/w/Update_9#Hotfix_9.3.3) | [forum](https://forums.warframe.com/topic/87914-hotfix-933/) | no |
| 102 | 2013-07-29 | Hotfix 9.3.4 | [Update 9#Hotfix 9.3.4](https://wiki.warframe.com/w/Update_9#Hotfix_9.3.4) | [forum](https://forums.warframe.com/topic/88013-hotfix-934/) | no |
| 103 | 2013-08-02 | Update 9.4 | [Update 9#Update 9.4](https://wiki.warframe.com/w/Update_9#Update_9.4) | [forum](https://forums.warframe.com/topic/89853-hotfix-94-double-affinity-weekend/) | no |
| 104 | 2013-08-02 | Hotfix 9.4.1 | [Update 9#Hotfix 9.4.1](https://wiki.warframe.com/w/Update_9#Hotfix_9.4.1) | [forum](https://forums.warframe.com/topic/90015-hotfix-941-double-affinity-weekend/) | no |
| 105 | 2013-08-09 | Update 9.5 | [Update 9#Update 9.5](https://wiki.warframe.com/w/Update_9#Update_9.5) | [forum](https://forums.warframe.com/topic/92568-update-95-operation-arid-fear/) | no |
| 106 | 2013-08-10 | Hotfix 9.5.1 | [Update 9#Hotfix 9.5.1](https://wiki.warframe.com/w/Update_9#Hotfix_9.5.1) | [forum](https://forums.warframe.com/topic/92756-hotfix-951/) | no |
| 107 | 2013-08-12 | Hotfix 9.5.2 | [Update 9#Hotfix 9.5.2](https://wiki.warframe.com/w/Update_9#Hotfix_9.5.2) | [forum](https://forums.warframe.com/topic/94214-hotfix-952/) | yes |
| 108 | 2013-08-14 | Hotfix 9.5.3 | [Update 9#Hotfix 9.5.3](https://wiki.warframe.com/w/Update_9#Hotfix_9.5.3) | [forum](https://forums.warframe.com/topic/95311-hotfix-953/) | yes |
| 109 | 2013-08-16 | Update 9.6 | [Update 9#Update 9.6](https://wiki.warframe.com/w/Update_9#Update_9.6) | [forum](https://forums.warframe.com/topic/96343-update-96/) | no |
| 110 | 2013-08-23 | Hotfix 9.6.1 | [Update 9#Hotfix 9.6.1](https://wiki.warframe.com/w/Update_9#Hotfix_9.6.1) | [forum](https://forums.warframe.com/topic/98468-hotfix-961/) | no |
| 111 | 2013-08-30 | Update 9.7 | [Update 9#Update 9.7](https://wiki.warframe.com/w/Update_9#Update_9.7) | [forum](https://forums.warframe.com/topic/100482-update-97/) | yes |
| 112 | 2013-08-30 | Hotfix 9.7.1 | [Update 9#Hotfix 9.7.1](https://wiki.warframe.com/w/Update_9#Hotfix_9.7.1) | [forum](https://forums.warframe.com/topic/100556-hotfix-971/) | no |
| 113 | 2013-09-03 | Hotfix 9.7.2 | [Update 9#Hotfix 9.7.2](https://wiki.warframe.com/w/Update_9#Hotfix_9.7.2) | [forum](https://forums.warframe.com/topic/101769-hotfix-972-the-reward-ening/) | no |
| 114 | 2013-09-03 | Hotfix 9.7.3 | [Update 9#Hotfix 9.7.3](https://wiki.warframe.com/w/Update_9#Hotfix_9.7.3) | [forum](https://forums.warframe.com/topic/101864-hotfix-973/) | yes |
| 115 | 2013-09-03 | Update 9.8 | [Update 9#Update 9.8](https://wiki.warframe.com/w/Update_9#Update_9.8) | [forum](https://forums.warframe.com/topic/102835-update-98/) | yes |
| 116 | 2013-09-03 | Hotfix 9.8.1 | [Update 9#Hotfix 9.8.1](https://wiki.warframe.com/w/Update_9#Hotfix_9.8.1) | [forum](https://forums.warframe.com/topic/102978-hotfix-981/) | no |
| 117 | 2013-09-03 | Hotfix 9.8.2 | [Update 9#Hotfix 9.8.2](https://wiki.warframe.com/w/Update_9#Hotfix_9.8.2) | [forum](https://forums.warframe.com/topic/102999-hotfix-982/) | no |
| 118 | 2013-09-07 | Hotfix 9.8.3 | [Update 9#Hotfix 9.8.3](https://wiki.warframe.com/w/Update_9#Hotfix_9.8.3) | [forum](https://forums.warframe.com/topic/103384-hotfix-983/) | no |
| 119 | 2013-09-09 | Hotfix 9.8.4 | [Update 9#Hotfix 9.8.4](https://wiki.warframe.com/w/Update_9#Hotfix_9.8.4) | [forum](https://forums.warframe.com/topic/104222-hotfix-984/) | yes |
| 120 | 2013-09-09 | Hotfix 9.8.5 | [Update 9#Hotfix 9.8.5](https://wiki.warframe.com/w/Update_9#Hotfix_9.8.5) | [forum](https://forums.warframe.com/topic/104304-hotfix-985/) | no |
| 121 | 2013-09-13 | Update 10.0 | [Update 10#Update 10.0](https://wiki.warframe.com/w/Update_10#Update_10.0) | [forum](https://forums.warframe.com/topic/105648-update-10-shadows-of-the-dead/) | yes |
| 122 | 2013-09-14 | Hotfix 10.0.1 | [Update 10#Hotfix 10.0.1](https://wiki.warframe.com/w/Update_10#Hotfix_10.0.1) | [forum](https://forums.warframe.com/topic/105954-hotfix-1001/) | yes |
| 123 | 2013-09-14 | Hotfix 10.0.2 | [Update 10#Hotfix 10.0.2](https://wiki.warframe.com/w/Update_10#Hotfix_10.0.2) | [forum](https://forums.warframe.com/topic/106032-hotfix-1002/) | no |
| 124 | 2013-09-14 | Hotfix 10.0.3 | [Update 10#Hotfix 10.0.3](https://wiki.warframe.com/w/Update_10#Hotfix_10.0.3) | [forum](https://forums.warframe.com/topic/106722-hotfix-1003/) | yes |
| 125 | 2013-09-17 | Hotfix 10.0.4 | [Update 10#Hotfix 10.0.4](https://wiki.warframe.com/w/Update_10#Hotfix_10.0.4) | [forum](https://forums.warframe.com/topic/108751-hotfix-1004/) | yes |
| 126 | 2013-09-18 | Hotfix 10.0.5 | [Update 10#Hotfix 10.0.5](https://wiki.warframe.com/w/Update_10#Hotfix_10.0.5) | [forum](https://forums.warframe.com/topic/109386-hotfix-1005-hotfix-1006/) | no |
| 127 | 2013-09-18 | Hotfix 10.0.6 | [Update 10#Hotfix 10.0.6](https://wiki.warframe.com/w/Update_10#Hotfix_10.0.6) | [forum](https://forums.warframe.com/topic/109386-hotfix-1005-hotfix-1006/) | no |
| 128 | 2013-09-19 | Hotfix 10.0.7 | [Update 10#Hotfix 10.0.7](https://wiki.warframe.com/w/Update_10#Hotfix_10.0.7) | [forum](https://forums.warframe.com/topic/110005-hotfix-1007/) | no |
| 129 | 2013-09-20 | Update 10.1 | [Update 10#Update 10.1](https://wiki.warframe.com/w/Update_10#Update_10.1) | [forum](https://forums.warframe.com/topic/110525-update-1010/) | no |
| 130 | 2013-09-23 | Hotfix 10.1.1 | [Update 10#Hotfix 10.1.1](https://wiki.warframe.com/w/Update_10#Hotfix_10.1.1) | [forum](https://forums.warframe.com/topic/112182-update-1011/) | no |
| 131 | 2013-09-24 | Hotfix 10.1.2 | [Update 10#Hotfix 10.1.2](https://wiki.warframe.com/w/Update_10#Hotfix_10.1.2) | [forum](https://forums.warframe.com/topic/112656-hotfix-1012/) | yes |
| 132 | 2013-09-25 | Hotfix 10.1.3 | [Update 10#Hotfix 10.1.3](https://wiki.warframe.com/w/Update_10#Hotfix_10.1.3) | [forum](https://forums.warframe.com/topic/113027-hotfix-1013/) | no |
| 133 | 2013-09-27 | Update 10.2 | [Update 10#Update 10.2](https://wiki.warframe.com/w/Update_10#Update_10.2) | [forum](https://forums.warframe.com/topic/113787-update-1020/) | no |
| 134 | 2013-10-04 | Hotfix 10.2.1 | [Update 10#Hotfix 10.2.1](https://wiki.warframe.com/w/Update_10#Hotfix_10.2.1) | [forum](https://forums.warframe.com/topic/116270-hotfix-1021/) | no |
| 135 | 2013-10-09 | Update 10.3 | [Update 10#Update 10.3](https://wiki.warframe.com/w/Update_10#Update_10.3) | [forum](https://forums.warframe.com/topic/117806-update-1030-hump-day/) | yes |
| 136 | 2013-10-09 | Hotfix 10.3.1 | [Update 10#Hotfix 10.3.1](https://wiki.warframe.com/w/Update_10#Hotfix_10.3.1) | [forum](https://forums.warframe.com/topic/118024-hotfix-1031-10311-10312-humpier-day/) | no |
| 137 | 2013-10-09 | Hotfix 10.3.1.1 | [Update 10#Hotfix 10.3.1.1](https://wiki.warframe.com/w/Update_10#Hotfix_10.3.1.1) | [forum](https://forums.warframe.com/topic/118024-hotfix-1031-10311-10312-humpier-day/) | no |
| 138 | 2013-10-09 | Hotfix 10.3.1.2 | [Update 10#Hotfix 10.3.1.2](https://wiki.warframe.com/w/Update_10#Hotfix_10.3.1.2) | [forum](https://forums.warframe.com/topic/118024-hotfix-1031-10311-10312-humpier-day/) | no |
| 139 | 2013-10-10 | Hotfix 10.3.2 | [Update 10#Hotfix 10.3.2](https://wiki.warframe.com/w/Update_10#Hotfix_10.3.2) | [forum](https://forums.warframe.com/topic/118455-hotfix-1032/) | no |
| 140 | 2013-10-12 | Hotfix 10.3.3 | [Update 10#Hotfix 10.3.3](https://wiki.warframe.com/w/Update_10#Hotfix_10.3.3) | [forum](https://forums.warframe.com/topic/118923-hotfix-1033-1034/) | no |
| 141 | 2013-10-12 | Hotfix 10.3.4 | [Update 10#Hotfix 10.3.4](https://wiki.warframe.com/w/Update_10#Hotfix_10.3.4) | [forum](https://forums.warframe.com/topic/118923-hotfix-1033-1034/) | no |
| 142 | 2013-10-16 | Update 10.4 | [Update 10#Update 10.4](https://wiki.warframe.com/w/Update_10#Update_10.4) | [forum](https://forums.warframe.com/topic/120557-update-1040/) | yes |
| 143 | 2013-10-18 | Hotfix 10.4.1 | [Update 10#Hotfix 10.4.1](https://wiki.warframe.com/w/Update_10#Hotfix_10.4.1) | [forum](https://forums.warframe.com/topic/121173-hotfix-1041/) | no |
| 144 | 2013-10-23 | Update 10.5 | [Update 10#Update 10.5](https://wiki.warframe.com/w/Update_10#Update_10.5) | [forum](https://forums.warframe.com/topic/122841-update-1050-the-gradivus-dilemma/) | yes |
| 145 | 2013-10-24 | Hotfix 10.5.1 | [Update 10#Hotfix 10.5.1](https://wiki.warframe.com/w/Update_10#Hotfix_10.5.1) | [forum](https://forums.warframe.com/topic/123306-hotfix-1051/) | no |
| 146 | 2013-10-24 | Hotfix 10.5.2 | [Update 10#Hotfix 10.5.2](https://wiki.warframe.com/w/Update_10#Hotfix_10.5.2) | [forum](https://forums.warframe.com/topic/123417-hotfix-1052/) | no |
| 147 | 2013-10-25 | Hotfix 10.5.3 | [Update 10#Hotfix 10.5.3](https://wiki.warframe.com/w/Update_10#Hotfix_10.5.3) | [forum](https://forums.warframe.com/topic/123878-hotfix-1053/) | no |
| 148 | 2013-10-27 | Hotfix 10.5.4 | [Update 10#Hotfix 10.5.4](https://wiki.warframe.com/w/Update_10#Hotfix_10.5.4) | [forum](https://forums.warframe.com/topic/124720-hotfix-1054/) | no |
| 149 | 2013-10-28 | Hotfix 10.5.5 | [Update 10#Hotfix 10.5.5](https://wiki.warframe.com/w/Update_10#Hotfix_10.5.5) | [forum](https://forums.warframe.com/topic/125283-hotfix-1055/) | no |
| 150 | 2013-10-29 | Hotfix 10.5.6 | [Update 10#Hotfix 10.5.6](https://wiki.warframe.com/w/Update_10#Hotfix_10.5.6) | [forum](https://forums.warframe.com/topic/125633-hotfix-1056/) | no |
| 151 | 2013-10-30 | Update 10.6 | [Update 10#Update 10.6](https://wiki.warframe.com/w/Update_10#Update_10.6) | [forum](https://forums.warframe.com/topic/126269-update-1060-the-vectis/) | no |
| 152 | 2013-11-01 | Hotfix 10.6.1 | [Update 10#Hotfix 10.6.1](https://wiki.warframe.com/w/Update_10#Hotfix_10.6.1) | [forum](https://forums.warframe.com/topic/127121-hotfix-1061-10611/) | no |
| 153 | 2013-11-01 | Hotfix 10.6.1.1 | [Update 10#Hotfix 10.6.1.1](https://wiki.warframe.com/w/Update_10#Hotfix_10.6.1.1) | [forum](https://forums.warframe.com/topic/127121-hotfix-1061-10611/) | no |
| 154 | 2013-11-05 | Hotfix 10.6.2 | [Update 10#Hotfix 10.6.2](https://wiki.warframe.com/w/Update_10#Hotfix_10.6.2) | [forum](https://forums.warframe.com/topic/128406-hotfix-1062/) | no |
| 155 | 2013-11-06 | Update 10.7 | [Update 10#Update 10.7](https://wiki.warframe.com/w/Update_10#Update_10.7) | [forum](https://forums.warframe.com/topic/128768-update-1070/) | yes |
| 156 | 2013-11-08 | Hotfix 10.7.1 | [Update 10#Hotfix 10.7.1](https://wiki.warframe.com/w/Update_10#Hotfix_10.7.1) | [forum](https://forums.warframe.com/topic/129289-hotfix-1071-double-resource-weekend/) | no |
| 157 | 2013-11-13 | Update 10.8 | [Update 10#Update 10.8](https://wiki.warframe.com/w/Update_10#Update_10.8) | [forum](https://forums.warframe.com/topic/130600-update-1080/) | no |
| 158 | 2013-11-20 | Update 11.0 | [Update 11#Update 11.0](https://wiki.warframe.com/w/Update_11#Update_11.0) | [forum](https://forums.warframe.com/topic/132825-update-11-valkyr-unleashed/) | yes |
| 159 | 2013-11-21 | Hotfix 11.0.1 | [Update 11#Hotfix 11.0.1](https://wiki.warframe.com/w/Update_11#Hotfix_11.0.1) | [forum](https://forums.warframe.com/topic/133329-hotfix-1101/) | yes |
| 160 | 2013-11-21 | Hotfix 11.0.2 | [Update 11#Hotfix 11.0.2](https://wiki.warframe.com/w/Update_11#Hotfix_11.0.2) | [forum](https://forums.warframe.com/topic/133476-hotfix-1102/) | yes |
| 161 | 2013-11-22 | Hotfix 11.0.3 | [Update 11#Hotfix 11.0.3](https://wiki.warframe.com/w/Update_11#Hotfix_11.0.3) | [forum](https://forums.warframe.com/topic/135065-hotfix-1103-hotter-than-ruk%E2%80%99s-guns/) | yes |
| 162 | 2013-11-22 | Hotfix 11.0.4 | [Update 11#Hotfix 11.0.4](https://wiki.warframe.com/w/Update_11#Hotfix_11.0.4) | [forum](https://forums.warframe.com/topic/135352-hotfix-1104/) | yes |
| 163 | 2013-11-23 | Hotfix 11.0.5 | [Update 11#Hotfix 11.0.5](https://wiki.warframe.com/w/Update_11#Hotfix_11.0.5) | [forum](https://forums.warframe.com/topic/135447-hotfix-1105/) | no |
| 164 | 2013-11-25 | Hotfix 11.0.6 | [Update 11#Hotfix 11.0.6](https://wiki.warframe.com/w/Update_11#Hotfix_11.0.6) | [forum](https://forums.warframe.com/topic/137755-hotfix-1106/) | yes |
| 165 | 2013-11-26 | Hotfix 11.0.7 | [Update 11#Hotfix 11.0.7](https://wiki.warframe.com/w/Update_11#Hotfix_11.0.7) | [forum](https://forums.warframe.com/topic/137891-hotfix-1107/) | no |
| 166 | 2013-11-27 | Update 11.1 | [Update 11#Update 11.1](https://wiki.warframe.com/w/Update_11#Update_11.1) | [forum](https://forums.warframe.com/topic/139326-update-1110/) | yes |
| 167 | 2013-11-28 | Hotfix 11.1.1 | [Update 11#Hotfix 11.1.1](https://wiki.warframe.com/w/Update_11#Hotfix_11.1.1) | [forum](https://forums.warframe.com/topic/139996-hotfix-1111/) | no |
| 168 | 2013-11-29 | Hotfix 11.1.2 | [Update 11#Hotfix 11.1.2](https://wiki.warframe.com/w/Update_11#Hotfix_11.1.2) | [forum](https://forums.warframe.com/topic/140638-hotfix-1112/) | yes |
| 169 | 2013-11-29 | Hotfix 11.1.3 | [Update 11#Hotfix 11.1.3](https://wiki.warframe.com/w/Update_11#Hotfix_11.1.3) | [forum](https://forums.warframe.com/topic/140820-hotfix-1113/) | no |
| 170 | 2013-12-04 | Update 11.2 | [Update 11#Update 11.2](https://wiki.warframe.com/w/Update_11#Update_11.2) | [forum](https://forums.warframe.com/topic/143351-update-1120/) | yes |
| 171 | 2013-12-06 | Hotfix 11.2.1 | [Update 11#Hotfix 11.2.1](https://wiki.warframe.com/w/Update_11#Hotfix_11.2.1) | [forum](https://forums.warframe.com/topic/144314-hotfix-1121/) | yes |
| 172 | 2013-12-12 | Update 11.3 | [Update 11#Update 11.3](https://wiki.warframe.com/w/Update_11#Update_11.3) | [forum](https://forums.warframe.com/topic/146580-update-1130/) | yes |
| 173 | 2013-12-12 | Hotfix 11.3.1 | [Update 11#Hotfix 11.3.1](https://wiki.warframe.com/w/Update_11#Hotfix_11.3.1) | [forum](https://forums.warframe.com/topic/146731-hotfix-1131/) | yes |
| 174 | 2013-12-13 | Hotfix 11.3.2 | [Update 11#Hotfix 11.3.2](https://wiki.warframe.com/w/Update_11#Hotfix_11.3.2) | [forum](https://forums.warframe.com/topic/147238-hotfix-1132/) | yes |
| 175 | 2013-12-13 | Hotfix 11.3.3 | [Update 11#Hotfix 11.3.3](https://wiki.warframe.com/w/Update_11#Hotfix_11.3.3) | [forum](https://forums.warframe.com/topic/147899-hotfix-1133/) | yes |
| 176 | 2013-12-19 | Update 11.5 | [Update 11#Update 11.5](https://wiki.warframe.com/w/Update_11#Update_11.5) | [forum](https://forums.warframe.com/topic/150623-update-1150-the-cicero-crisis/) | yes |
| 177 | 2013-12-19 | Hotfix 11.5.1 | [Update 11#Hotfix 11.5.1](https://wiki.warframe.com/w/Update_11#Hotfix_11.5.1) | [forum](https://forums.warframe.com/topic/150720-hotfix-1151/) | no |
| 178 | 2013-12-20 | Hotfix 11.5.2 | [Update 11#Hotfix 11.5.2](https://wiki.warframe.com/w/Update_11#Hotfix_11.5.2) | [forum](https://forums.warframe.com/topic/151302-hotfix-1152/) | yes |
| 179 | 2013-12-21 | Hotfix 11.5.3 | [Update 11#Hotfix 11.5.3](https://wiki.warframe.com/w/Update_11#Hotfix_11.5.3) | [forum](https://forums.warframe.com/topic/152081-hotfix-1153/) | yes |
| 180 | 2013-12-22 | Hotfix 11.5.4 | [Update 11#Hotfix 11.5.4](https://wiki.warframe.com/w/Update_11#Hotfix_11.5.4) | [forum](https://forums.warframe.com/topic/152924-hotfix-1154/) | yes |
| 181 | 2013-12-31 | Hotfix 11.5.5 | [Update 11#Hotfix 11.5.5](https://wiki.warframe.com/w/Update_11#Hotfix_11.5.5) | [forum](https://forums.warframe.com/topic/157009-hotfix-1155/) | no |
| 182 | 2014-01-02 | Hotfix 11.5.6 | [Update 11#Hotfix 11.5.6](https://wiki.warframe.com/w/Update_11#Hotfix_11.5.6) | [forum](https://forums.warframe.com/topic/158190-hotfix-1156/) | no |
| 183 | 2014-01-03 | Hotfix 11.5.7 | [Update 11#Hotfix 11.5.7](https://wiki.warframe.com/w/Update_11#Hotfix_11.5.7) | [forum](https://forums.warframe.com/topic/158705-hotfix-1157/) | no |
| 184 | 2014-01-06 | Hotfix 11.5.8 | [Update 11#Hotfix 11.5.8](https://wiki.warframe.com/w/Update_11#Hotfix_11.5.8) | [forum](https://forums.warframe.com/topic/160058-hotfix-1158/) | no |
| 185 | 2014-01-08 | Update 11.6 | [Update 11#Update 11.6](https://wiki.warframe.com/w/Update_11#Update_11.6) | [forum](https://forums.warframe.com/topic/161101-update-1160/) | yes |
| 186 | 2014-01-10 | Hotfix 11.6.1 | [Update 11#Hotfix 11.6.1](https://wiki.warframe.com/w/Update_11#Hotfix_11.6.1) | [forum](https://forums.warframe.com/topic/161944-hotfix-1161/) | yes |
| 187 | 2014-01-11 | Hotfix 11.6.1.1 | [Update 11#Hotfix 11.6.1.1](https://wiki.warframe.com/w/Update_11#Hotfix_11.6.1.1) | [forum](https://forums.warframe.com/topic/162202-hotfix-11611/) | no |
| 188 | 2014-01-15 | Update 11.7 | [Update 11#Update 11.7](https://wiki.warframe.com/w/Update_11#Update_11.7) | [forum](https://forums.warframe.com/topic/164093-update-1170-1171/) | yes |
| 189 | 2014-01-15 | Hotfix 11.7.1 | [Update 11#Hotfix 11.7.1](https://wiki.warframe.com/w/Update_11#Hotfix_11.7.1) | [forum](https://forums.warframe.com/topic/164093-update-1170-1171/) | no |
| 190 | 2014-01-16 | Hotfix 11.7.2 | [Update 11#Hotfix 11.7.2](https://wiki.warframe.com/w/Update_11#Hotfix_11.7.2) | [forum](https://forums.warframe.com/topic/164261-hotfix-1172/) | no |
| 191 | 2014-01-17 | Hotfix 11.7.3 | [Update 11#Hotfix 11.7.3](https://wiki.warframe.com/w/Update_11#Hotfix_11.7.3) | [forum](https://forums.warframe.com/topic/164930-hotfix-1173/) | yes |
| 192 | 2014-01-22 | Update 11.8 | [Update 11#Update 11.8](https://wiki.warframe.com/w/Update_11#Update_11.8) | [forum](https://forums.warframe.com/topic/166879-update-1180/) | no |
| 193 | 2014-01-22 | Hotfix 11.8.1 | [Update 11#Hotfix 11.8.1](https://wiki.warframe.com/w/Update_11#Hotfix_11.8.1) | [forum](https://forums.warframe.com/topic/166934-hotfix-1181/) | no |
| 194 | 2014-01-22 | Hotfix 11.8.2 | [Update 11#Hotfix 11.8.2](https://wiki.warframe.com/w/Update_11#Hotfix_11.8.2) | [forum](https://forums.warframe.com/topic/166989-hotfix-1182/) | no |
| 195 | 2014-01-24 | Hotfix 11.8.3 | [Update 11#Hotfix 11.8.3](https://wiki.warframe.com/w/Update_11#Hotfix_11.8.3) | [forum](https://forums.warframe.com/topic/167720-hotfix-1183/) | no |
| 196 | 2014-01-29 | Update 11.9 | [Update 11#Update 11.9](https://wiki.warframe.com/w/Update_11#Update_11.9) | [forum](https://forums.warframe.com/topic/169833-update-1190-1191-operation-oxium-espionage/) | no |
| 197 | 2014-01-29 | Hotfix 11.9.1 | [Update 11#Hotfix 11.9.1](https://wiki.warframe.com/w/Update_11#Hotfix_11.9.1) | [forum](https://forums.warframe.com/topic/169833-update-1190-1191-operation-oxium-espionage/) | yes |
| 198 | 2014-01-30 | Hotfix 11.9.2 | [Update 11#Hotfix 11.9.2](https://wiki.warframe.com/w/Update_11#Hotfix_11.9.2) | [forum](https://forums.warframe.com/topic/170183-hotfix-1192/) | yes |
| 199 | 2014-02-05 | Update 12.0 | [Update 12#Update 12.0](https://wiki.warframe.com/w/Update_12#Update_12.0) | [forum](https://forums.warframe.com/topic/172913-update-12-zephyr-rises/) | yes |
| 200 | 2014-02-06 | Hotfix 12.0.1 | [Update 12#Hotfix 12.0.1](https://wiki.warframe.com/w/Update_12#Hotfix_12.0.1) | [forum](https://forums.warframe.com/topic/173291-hotfix-1201/) | yes |
| 201 | 2014-02-06 | Hotfix 12.0.2 | [Update 12#Hotfix 12.0.2](https://wiki.warframe.com/w/Update_12#Hotfix_12.0.2) | [forum](https://forums.warframe.com/topic/174127-hotfix-1202/) | no |
| 202 | 2014-02-07 | Hotfix 12.0.3 | [Update 12#Hotfix 12.0.3](https://wiki.warframe.com/w/Update_12#Hotfix_12.0.3) | [forum](https://forums.warframe.com/topic/174833-hotfix-1203/) | no |
| 203 | 2014-02-07 | Hotfix 12.0.4 | [Update 12#Hotfix 12.0.4](https://wiki.warframe.com/w/Update_12#Hotfix_12.0.4) | [forum](https://forums.warframe.com/topic/175069-hotfix-1204/) | no |
| 204 | 2014-02-10 | Hotfix 12.0.5 | [Update 12#Hotfix 12.0.5](https://wiki.warframe.com/w/Update_12#Hotfix_12.0.5) | [forum](https://forums.warframe.com/topic/177262-hotfix-1205/) | yes |
| 205 | 2014-02-13 | Update 12.1 | [Update 12#Update 12.1](https://wiki.warframe.com/w/Update_12#Update_12.1) | [forum](https://forums.warframe.com/topic/178607-update-1210-grinlok/) | no |
| 206 | 2014-02-13 | Hotfix 12.1.1 | [Update 12#Hotfix 12.1.1](https://wiki.warframe.com/w/Update_12#Hotfix_12.1.1) | [forum](https://forums.warframe.com/topic/179019-hotfix-1211/) | no |
| 207 | 2014-02-14 | Hotfix 12.1.2 | [Update 12#Hotfix 12.1.2](https://wiki.warframe.com/w/Update_12#Hotfix_12.1.2) | [forum](https://forums.warframe.com/topic/179717-hotfix-1212/) | no |
| 208 | 2014-02-19 | Update 12.2 | [Update 12#Update 12.2](https://wiki.warframe.com/w/Update_12#Update_12.2) | [forum](https://forums.warframe.com/topic/182229-update-1220-castanas/) | yes |
| 209 | 2014-02-20 | Hotfix 12.2.1 | [Update 12#Hotfix 12.2.1](https://wiki.warframe.com/w/Update_12#Hotfix_12.2.1) | [forum](https://forums.warframe.com/topic/182504-hotfix-1221/) | no |
| 210 | 2014-02-27 | Update 12.3 | [Update 12#Update 12.3](https://wiki.warframe.com/w/Update_12#Update_12.3) | [forum](https://forums.warframe.com/topic/186244-update-1230-the-grustrag-three/) | no |
| 211 | 2014-02-27 | Hotfix 12.3.1 | [Update 12#Hotfix 12.3.1](https://wiki.warframe.com/w/Update_12#Hotfix_12.3.1) | [forum](https://forums.warframe.com/topic/186309-hotfix-1231/) | no |
| 212 | 2014-02-27 | Hotfix 12.3.2 | [Update 12#Hotfix 12.3.2](https://wiki.warframe.com/w/Update_12#Hotfix_12.3.2) | [forum](https://forums.warframe.com/topic/186716-hotfix-1232/) | no |
| 213 | 2014-03-05 | Update 12.4 | [Update 12#Update 12.4](https://wiki.warframe.com/w/Update_12#Update_12.4) | [forum](https://forums.warframe.com/topic/189809-update-1240/) | yes |
| 214 | 2014-03-06 | Hotfix 12.4.1 | [Update 12#Hotfix 12.4.1](https://wiki.warframe.com/w/Update_12#Hotfix_12.4.1) | [forum](https://forums.warframe.com/topic/190653-hotfix-1241/) | no |
| 215 | 2014-03-07 | Hotfix 12.4.2 | [Update 12#Hotfix 12.4.2](https://wiki.warframe.com/w/Update_12#Hotfix_12.4.2) | [forum](https://forums.warframe.com/topic/191237-hotfix-1242/) | no |
| 216 | 2014-03-10 | Hotfix 12.4.3 | [Update 12#Hotfix 12.4.3](https://wiki.warframe.com/w/Update_12#Hotfix_12.4.3) | [forum](https://forums.warframe.com/topic/193399-hotfix-1243/) | no |
| 217 | 2014-03-10 | Hotfix 12.4.4 | [Update 12#Hotfix 12.4.4](https://wiki.warframe.com/w/Update_12#Hotfix_12.4.4) | [forum](https://forums.warframe.com/topic/193552-hotfix-1244/) | no |
| 218 | 2014-03-12 | Hotfix 12.4.5 | [Update 12#Hotfix 12.4.5](https://wiki.warframe.com/w/Update_12#Hotfix_12.4.5) | [forum](https://forums.warframe.com/topic/194749-hotfix-1245/) | yes |
| 219 | 2014-03-17 | Hotfix 12.4.6 | [Update 12#Hotfix 12.4.6](https://wiki.warframe.com/w/Update_12#Hotfix_12.4.6) | [forum](https://forums.warframe.com/topic/197103-hotfix-1246-luck-o-the-lotus/) | no |
| 220 | 2014-03-19 | Update 12.5 | [Update 12#Update 12.5](https://wiki.warframe.com/w/Update_12#Update_12.5) | [forum](https://forums.warframe.com/topic/198137-update-1250-helios/) | no |
| 221 | 2014-03-19 | Hotfix 12.5.1 | [Update 12#Hotfix 12.5.1](https://wiki.warframe.com/w/Update_12#Hotfix_12.5.1) | [forum](https://forums.warframe.com/topic/198348-hotfix-1251/) | no |
| 222 | 2014-03-21 | Hotfix 12.5.2 | [Update 12#Hotfix 12.5.2](https://wiki.warframe.com/w/Update_12#Hotfix_12.5.2) | [forum](https://forums.warframe.com/topic/199117-hotfix-1252/) | no |
| 223 | 2014-03-24 | Hotfix 12.5.3 | [Update 12#Hotfix 12.5.3](https://wiki.warframe.com/w/Update_12#Hotfix_12.5.3) | [forum](https://forums.warframe.com/topic/200550-hotfix-1253/) | no |
| 224 | 2014-03-26 | Update 12.6 | [Update 12#Update 12.6](https://wiki.warframe.com/w/Update_12#Update_12.6) | [forum](https://forums.warframe.com/topic/201473-update-1260-dex-furis-limited-time-gift/) | yes |
| 225 | 2014-03-26 | Hotfix 12.6.1 | [Update 12#Hotfix 12.6.1](https://wiki.warframe.com/w/Update_12#Hotfix_12.6.1) | [forum](https://forums.warframe.com/topic/201557-hotfix-1261/) | no |
| 226 | 2014-04-09 | Update 13.0 | [Update 13#Update 13.0](https://wiki.warframe.com/w/Update_13#Update_13.0) | [forum](https://forums.warframe.com/index.php?/topic/209324-update-13-dark-sectors/) | yes |
| 227 | 2014-04-10 | Hotfix 13.0.1 | [Update 13#Hotfix 13.0.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.0.1) | [forum](https://forums.warframe.com/topic/209535-hotfix-1301/) | yes |
| 228 | 2014-04-10 | Hotfix 13.0.2 | [Update 13#Hotfix 13.0.2](https://wiki.warframe.com/w/Update_13#Hotfix_13.0.2) | [forum](https://forums.warframe.com/topic/210258-hotfix-1302/) | no |
| 229 | 2014-04-10 | Hotfix 13.0.3 | [Update 13#Hotfix 13.0.3](https://wiki.warframe.com/w/Update_13#Hotfix_13.0.3) | [forum](https://forums.warframe.com/topic/210693-hotfix-1303/) | no |
| 230 | 2014-04-11 | Hotfix 13.0.4 | [Update 13#Hotfix 13.0.4](https://wiki.warframe.com/w/Update_13#Hotfix_13.0.4) | [forum](https://forums.warframe.com/topic/212197-hotfix-1304/) | no |
| 231 | 2014-04-13 | Hotfix 13.0.5 | [Update 13#Hotfix 13.0.5](https://wiki.warframe.com/w/Update_13#Hotfix_13.0.5) | [forum](https://forums.warframe.com/topic/214088-hotfix-1305/) | no |
| 232 | 2014-04-17 | Hotfix 13.0.6 | [Update 13#Hotfix 13.0.6](https://wiki.warframe.com/w/Update_13#Hotfix_13.0.6) | [forum](https://forums.warframe.com/topic/217108-hotfix-1306130713071/) | yes |
| 233 | 2014-04-17 | Hotfix 13.0.7 | [Update 13#Hotfix 13.0.7](https://wiki.warframe.com/w/Update_13#Hotfix_13.0.7) | [forum](https://forums.warframe.com/topic/217108-hotfix-1306130713071/) | no |
| 234 | 2014-04-17 | Hotfix 13.0.7.1 | [Update 13#Hotfix 13.0.7.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.0.7.1) | [forum](https://forums.warframe.com/topic/217108-hotfix-1306130713071/) | no |
| 235 | 2014-04-23 | Update 13.1 | [Update 13#Update 13.1.0](https://wiki.warframe.com/w/Update_13#Update_13.1.0) | [forum](https://forums.warframe.com/topic/220848-update-1310-amprex/) | yes |
| 236 | 2014-04-23 | Hotfix 13.1.1 | [Update 13#Hotfix 13.1.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.1.1) | [forum](https://forums.warframe.com/topic/220915-hotfix-1311/) | no |
| 237 | 2014-04-25 | Hotfix 13.1.2 | [Update 13#Hotfix 13.1.2](https://wiki.warframe.com/w/Update_13#Hotfix_13.1.2) | [forum](https://forums.warframe.com/topic/222026-hotfix-1312/) | no |
| 238 | 2014-05-01 | Update 13.2 | [Update 13#Update 13.2](https://wiki.warframe.com/w/Update_13#Update_13.2) | [forum](https://forums.warframe.com/topic/224977-update-1320-specters-of-liberty/) | no |
| 239 | 2014-05-01 | Hotfix 13.2.1 | [Update 13#Hotfix 13.2.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.2.1) | [forum](https://forums.warframe.com/topic/225192-hotfix-1321/) | no |
| 240 | 2014-05-02 | Hotfix 13.2.2 | [Update 13#Hotfix 13.2.2](https://wiki.warframe.com/w/Update_13#Hotfix_13.2.2) | [forum](https://forums.warframe.com/topic/225898-hotfix-132213221/) | no |
| 241 | 2014-05-02 | Hotfix 13.2.2.1 | [Update 13#Hotfix 13.2.2.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.2.2.1) | [forum](https://forums.warframe.com/topic/225898-hotfix-132213221/) | no |
| 242 | 2014-05-07 | Hotfix 13.2.3 | [Update 13#Hotfix 13.2.3](https://wiki.warframe.com/w/Update_13#Hotfix_13.2.3) | [forum](https://forums.warframe.com/topic/228310-hotfix-1323/) | no |
| 243 | 2014-05-09 | Hotfix 13.2.4 | [Update 13#Hotfix 13.2.4](https://wiki.warframe.com/w/Update_13#Hotfix_13.2.4) | [forum](https://forums.warframe.com/topic/229195-hotfix-1324/) | no |
| 244 | 2014-05-14 | Update 13.3 | [Update 13#Update 13.3](https://wiki.warframe.com/w/Update_13#Update_13.3) | [forum](https://forums.warframe.com/topic/231590-update-1330-pack-hunters/) | yes |
| 245 | 2014-05-15 | Hotfix 13.3.1 | [Update 13#Hotfix 13.3.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.3.1) | [forum](https://forums.warframe.com/topic/232152-hotfix-1331/) | yes |
| 246 | 2014-05-21 | Update 13.4 | [Update 13#Update 13.4](https://wiki.warframe.com/w/Update_13#Update_13.4) | [forum](https://forums.warframe.com/topic/234889-1340-serro-psa/) | yes |
| 247 | 2014-05-23 | Hotfix 13.4.1 | [Update 13#Hotfix 13.4.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.4.1) | [forum](https://forums.warframe.com/topic/235797-hotfix-1341/) | no |
| 248 | 2014-05-28 | Update 13.5 | [Update 13#Update 13.5.0](https://wiki.warframe.com/w/Update_13#Update_13.5.0) | [forum](https://forums.warframe.com/topic/238069-update-1350-edo-armor-nami-solo/) | yes |
| 249 | 2014-05-30 | Hotfix 13.5.1 | [Update 13#Hotfix 13.5.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.5.1) | [forum](https://forums.warframe.com/topic/238867-hotfix-1351/) | yes |
| 250 | 2014-05-30 | Hotfix 13.5.2 | [Update 13#Hotfix 13.5.2](https://wiki.warframe.com/w/Update_13#Hotfix_13.5.2) | [forum](https://forums.warframe.com/topic/239114-hotfix-1352-1353/) | yes |
| 251 | 2014-05-30 | Hotfix 13.5.3 | [Update 13#Hotfix 13.5.3](https://wiki.warframe.com/w/Update_13#Hotfix_13.5.3) | [forum](https://forums.warframe.com/topic/239114-hotfix-1352-1353/) | no |
| 252 | 2014-06-04 | Update 13.6 | [Update 13#Update 13.6](https://wiki.warframe.com/w/Update_13#Update_13.6) | [forum](https://forums.warframe.com/topic/241372-update-1360-13601-pyrana/) | yes |
| 253 | 2014-06-04 | Hotfix 13.6.0.1 | [Update 13#Hotfix 13.6.0.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.6.0.1) | [forum](https://forums.warframe.com/topic/241372-update-1360-13601-pyrana/) | no |
| 254 | 2014-06-06 | Hotfix 13.6.1 | [Update 13#Hotfix 13.6.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.6.1) | [forum](https://forums.warframe.com/topic/242306-hotfix-1361/) | no |
| 255 | 2014-06-11 | Update 13.7 | [Update 13#Update 13.7](https://wiki.warframe.com/w/Update_13#Update_13.7) | [forum](https://forums.warframe.com/topic/244507-update-1370-13701-depths-of-the-void/) | no |
| 256 | 2014-06-11 | Hotfix 13.7.0.1 | [Update 13#Hotfix 13.7.0.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.7.0.1) | [forum](https://forums.warframe.com/topic/244507-update-1370-13701-depths-of-the-void/) | no |
| 257 | 2014-06-12 | Hotfix 13.7.1 | [Update 13#Hotfix 13.7.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.7.1) | [forum](https://forums.warframe.com/topic/245171-update-1371/) | no |
| 258 | 2014-06-13 | Hotfix 13.7.2 | [Update 13#Hotfix 13.7.2](https://wiki.warframe.com/w/Update_13#Hotfix_13.7.2) | [forum](https://forums.warframe.com/topic/245835-hotfix-1372/) | yes |
| 259 | 2014-06-19 | Update 13.8 | [Update 13#Update 13.8](https://wiki.warframe.com/w/Update_13#Update_13.8) | [forum](https://forums.warframe.com/topic/249133-update-1380-breeding-grounds/) | no |
| 260 | 2014-06-19 | Hotfix 13.8.1 | [Update 13#Hotfix 13.8.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.8.1) | [forum](https://forums.warframe.com/topic/249338-hotfix-1381/) | no |
| 261 | 2014-06-20 | Hotfix 13.8.2 | [Update 13#Hotfix 13.8.2](https://wiki.warframe.com/w/Update_13#Hotfix_13.8.2) | [forum](https://forums.warframe.com/topic/249718-hotfix-1382/) | no |
| 262 | 2014-06-20 | Hotfix 13.8.3 | [Update 13#Hotfix 13.8.3](https://wiki.warframe.com/w/Update_13#Hotfix_13.8.3) | [forum](https://forums.warframe.com/topic/249999-hotfix-1383/) | no |
| 263 | 2014-06-23 | Hotfix 13.8.4 | [Update 13#Hotfix 13.8.4](https://wiki.warframe.com/w/Update_13#Hotfix_13.8.4) | [forum](https://forums.warframe.com/topic/251648-hotfix-1384/) | yes |
| 264 | 2014-06-24 | Hotfix 13.8.5 | [Update 13#Hotfix 13.8.5](https://wiki.warframe.com/w/Update_13#Hotfix_13.8.5) | [forum](https://forums.warframe.com/topic/252015-hotfix-1385/) | no |
| 265 | 2014-06-25 | Update 13.9 | [Update 13#Update 13.9](https://wiki.warframe.com/w/Update_13#Update_13.9) | [forum](https://forums.warframe.com/topic/252764-1390-13901-the-venka/) | yes |
| 266 | 2014-06-25 | Hotfix 13.9.0.1 | [Update 13#Hotfix 13.9.0.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.9.0.1) | [forum](https://forums.warframe.com/topic/252764-1390-13901-the-venka/) | no |
| 267 | 2014-06-26 | Hotfix 13.9.0.2 | [Update 13#Hotfix 13.9.0.2](https://wiki.warframe.com/w/Update_13#Hotfix_13.9.0.2) | [forum](https://forums.warframe.com/topic/253345-hotfix-13902/) | no |
| 268 | 2014-07-02 | Hotfix 13.9.1 | [Update 13#Hotfix 13.9.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.9.1) | [forum](https://forums.warframe.com/index.php?/topic/256210-hotfix-1391/) | no |
| 269 | 2014-07-03 | Hotfix 13.9.1.1 | [Update 13#Hotfix 13.9.1.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.9.1.1) | [forum](https://forums.warframe.com/topic/256615-hotfix-13911/) | no |
| 270 | 2014-07-09 | Hotfix 13.9.2 | [Update 13#Hotfix 13.9.2](https://wiki.warframe.com/w/Update_13#Hotfix_13.9.2) | [forum](https://forums.warframe.com/topic/259187-hotfix-1392/) | yes |
| 271 | 2014-07-11 | Hotfix 13.9.3.1 | [Update 13#Hotfix 13.9.3.1](https://wiki.warframe.com/w/Update_13#Hotfix_13.9.3.1) | [forum](https://forums.warframe.com/topic/260180-hotfix-13931/) | no |
| 272 | 2014-07-18 | Update 14.0 | [Update 14#Update 14.0](https://wiki.warframe.com/w/Update_14#Update_14.0) | [forum](https://forums.warframe.com/topic/263213-update-14-the-mad-cephalon/) | yes |
| 273 | 2014-07-18 | Hotfix 14.0.1 | [Update 14#Hotfix 14.0.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.0.1) | [forum](https://forums.warframe.com/topic/264446-hotfix-1401/) | no |
| 274 | 2014-07-19 | Hotfix 14.0.2 | [Update 14#Hotfix 14.0.2](https://wiki.warframe.com/w/Update_14#Hotfix_14.0.2) | [forum](https://forums.warframe.com/topic/266200-hotfix-1402/) | no |
| 275 | 2014-07-20 | Hotfix 14.0.3 | [Update 14#Hotfix 14.0.3](https://wiki.warframe.com/w/Update_14#Hotfix_14.0.3) | [forum](https://forums.warframe.com/topic/266549-hotfix-1403/) | no |
| 276 | 2014-07-21 | Hotfix 14.0.4 | [Update 14#Hotfix 14.0.4](https://wiki.warframe.com/w/Update_14#Hotfix_14.0.4) | [forum](https://forums.warframe.com/topic/267655-hotfix-1404/) | no |
| 277 | 2014-07-21 | Hotfix 14.0.5 | [Update 14#Hotfix 14.0.5](https://wiki.warframe.com/w/Update_14#Hotfix_14.0.5) | [forum](https://forums.warframe.com/topic/269089-hotfix-1405/) | no |
| 278 | 2014-07-22 | Hotfix 14.0.6 | [Update 14#Hotfix 14.0.6](https://wiki.warframe.com/w/Update_14#Hotfix_14.0.6) | [forum](https://forums.warframe.com/topic/270031-hotfix-1406/) | yes |
| 279 | 2014-07-22 | Hotfix 14.0.7 | [Update 14#Hotfix 14.0.7](https://wiki.warframe.com/w/Update_14#Hotfix_14.0.7) | [forum](https://forums.warframe.com/topic/270543-hotfix-1407-14071/) | no |
| 280 | 2014-07-22 | Hotfix 14.0.7.1 | [Update 14#Hotfix 14.0.7.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.0.7.1) | [forum](https://forums.warframe.com/topic/270543-hotfix-1407-14071/) | no |
| 281 | 2014-07-24 | Hotfix 14.0.8 | [Update 14#Hotfix 14.0.8](https://wiki.warframe.com/w/Update_14#Hotfix_14.0.8) | [forum](https://forums.warframe.com/topic/272088-hotfix-1408/) | yes |
| 282 | 2014-07-26 | Hotfix 14.0.9 | [Update 14#Hotfix 14.0.9](https://wiki.warframe.com/w/Update_14#Hotfix_14.0.9) | [forum](https://forums.warframe.com/topic/273702-hotfix-1409/) | yes |
| 283 | 2014-07-28 | Hotfix 14.0.10 | [Update 14#Hotfix 14.0.10](https://wiki.warframe.com/w/Update_14#Hotfix_14.0.10) | [forum](https://forums.warframe.com/topic/276638-hotfix-14010/) | no |
| 284 | 2014-07-30 | Hotfix 14.0.11 | [Update 14#Hotfix 14.0.11](https://wiki.warframe.com/w/Update_14#Hotfix_14.0.11) | [forum](https://forums.warframe.com/topic/278042-hotfix-14011/) | yes |
| 285 | 2014-07-30 | Update 14.1 | [Update 14#Update 14.1](https://wiki.warframe.com/w/Update_14#Update_14.1) | [forum](https://forums.warframe.com/topic/279074-update-1410-quanta-dendra/) | no |
| 286 | 2014-07-30 | Hotfix 14.1.1 | [Update 14#Hotfix 14.1.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.1.1) | [forum](https://forums.warframe.com/topic/279252-hotfix-1411/) | no |
| 287 | 2014-08-01 | Hotfix 14.1.2 | [Update 14#Hotfix 14.1.2](https://wiki.warframe.com/w/Update_14#Hotfix_14.1.2) | [forum](https://forums.warframe.com/topic/280072-hotfix-1412-14121/) | yes |
| 288 | 2014-08-01 | Hotfix 14.1.2.1 | [Update 14#Hotfix 14.1.2.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.1.2.1) | [forum](https://forums.warframe.com/topic/280072-hotfix-1412-14121/) | no |
| 289 | 2014-08-02 | Hotfix 14.1.3 | [Update 14#Hotfix 14.1.3](https://wiki.warframe.com/w/Update_14#Hotfix_14.1.3) | [forum](https://forums.warframe.com/topic/280774-hotfix-1413/) | yes |
| 290 | 2014-08-06 | Hotfix 14.1.4 | [Update 14#Hotfix 14.1.4](https://wiki.warframe.com/w/Update_14#Hotfix_14.1.4) | [forum](https://forums.warframe.com/topic/284750-hotfix-1414/) | yes |
| 291 | 2014-08-13 | Update 14.2 | [Update 14#Update 14.2](https://wiki.warframe.com/w/Update_14#Update_14.2) | [forum](https://forums.warframe.com/topic/289522-update-1420-avalanche-offensive/) | yes |
| 292 | 2014-08-14 | Hotfix 14.2.1 | [Update 14#Hotfix 14.2.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.2.1) | [forum](https://forums.warframe.com/topic/290225-hotfix-1421/) | no |
| 293 | 2014-08-15 | Hotfix 14.2.2 | [Update 14#Hotfix 14.2.2](https://wiki.warframe.com/w/Update_14#Hotfix_14.2.2) | [forum](https://forums.warframe.com/topic/291076-hotfix-1422/) | no |
| 294 | 2014-08-21 | Hotfix 14.2.3 | [Update 14#Hotfix 14.2.3](https://wiki.warframe.com/w/Update_14#Hotfix_14.2.3) | [forum](https://forums.warframe.com/topic/294208-hotfix-1423/) | yes |
| 295 | 2014-08-23 | Hotfix 14.2.4 | [Update 14#Hotfix 14.2.4](https://wiki.warframe.com/w/Update_14#Hotfix_14.2.4) | [forum](https://forums.warframe.com/topic/295581-hotfix-1424-tactical-alert-hyena-facility/) | no |
| 296 | 2014-08-28 | Update 14.5 | [Update 14#Update 14.5](https://wiki.warframe.com/w/Update_14#Update_14.5) | [forum](https://forums.warframe.com/topic/298960-update-145-operation-cryotic-front/) | yes |
| 297 | 2014-08-28 | Hotfix 14.5.0.1 | [Update 14#Hotfix 14.5.0.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.5.0.1) | [forum](https://forums.warframe.com/topic/299228-hotfix-14501-14502/) | no |
| 298 | 2014-08-28 | Hotfix 14.5.0.2 | [Update 14#Hotfix 14.5.0.2](https://wiki.warframe.com/w/Update_14#Hotfix_14.5.0.2) | [forum](https://forums.warframe.com/topic/299228-hotfix-14501-14502/) | no |
| 299 | 2014-08-29 | Hotfix 14.5.0.3 | [Update 14#Hotfix 14.5.0.3](https://wiki.warframe.com/w/Update_14#Hotfix_14.5.0.3) | [forum](https://forums.warframe.com/topic/300082-hotfix-14503/) | no |
| 300 | 2014-08-30 | Hotfix 14.5.1 | [Update 14#Hotfix 14.5.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.5.1) | [forum](https://forums.warframe.com/topic/300491-hotfix-145114511/) | no |
| 301 | 2014-08-31 | Hotfix 14.5.1.1 | [Update 14#Hotfix 14.5.1.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.5.1.1) | [forum](https://forums.warframe.com/topic/300491-hotfix-145114511/) | no |
| 302 | 2014-09-03 | Hotfix 14.5.2 | [Update 14#Hotfix 14.5.2](https://wiki.warframe.com/w/Update_14#Hotfix_14.5.2) | [forum](https://forums.warframe.com/topic/303889-hotfix-1452/) | yes |
| 303 | 2014-09-11 | Update 14.6 | [Update 14#Update 14.6](https://wiki.warframe.com/w/Update_14#Update_14.6) | [forum](https://forums.warframe.com/topic/307792-update-1460/) | yes |
| 304 | 2014-09-11 | Hotfix 14.6.1 | [Update 14#Hotfix 14.6.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.6.1) | [forum](https://forums.warframe.com/topic/308432-hotfix-1461/) | no |
| 305 | 2014-09-17 | Update 14.7 | [Update 14#Update 14.7](https://wiki.warframe.com/w/Update_14#Update_14.7) | [forum](https://forums.warframe.com/topic/311669-update-1470-operation-gate-crash/) | yes |
| 306 | 2014-09-18 | Hotfix 14.7.1 | [Update 14#Hotfix 14.7.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.7.1) | [forum](https://forums.warframe.com/topic/311712-hotfix-1471/) | no |
| 307 | 2014-09-18 | Hotfix 14.7.2 | [Update 14#Hotfix 14.7.2](https://wiki.warframe.com/w/Update_14#Hotfix_14.7.2) | [forum](https://forums.warframe.com/topic/312035-hotfix-1472/) | yes |
| 308 | 2014-09-19 | Hotfix 14.7.3 | [Update 14#Hotfix 14.7.3](https://wiki.warframe.com/w/Update_14#Hotfix_14.7.3) | [forum](https://forums.warframe.com/topic/312092-hotfix-1473-14731/) | no |
| 309 | 2014-09-19 | Hotfix 14.7.3.1 | [Update 14#Hotfix 14.7.3.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.7.3.1) | [forum](https://forums.warframe.com/topic/312092-hotfix-1473-14731/) | no |
| 310 | 2014-09-20 | Hotfix 14.7.4 | [Update 14#Hotfix 14.7.4](https://wiki.warframe.com/w/Update_14#Hotfix_14.7.4) | [forum](https://forums.warframe.com/topic/312574-hotfix-1474/) | yes |
| 311 | 2014-09-24 | Update 14.8 | [Update 14#Update 14.8](https://wiki.warframe.com/w/Update_14#Update_14.8) | [forum](https://forums.warframe.com/topic/314372-update-1480-nyx-prime/) | no |
| 312 | 2014-09-25 | Hotfix 14.8.1 | [Update 14#Hotfix 14.8.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.8.1) | [forum](https://forums.warframe.com/topic/315127-hotfix-1481/) | no |
| 313 | 2014-10-01 | Update 14.9 | [Update 14#Update 14.9](https://wiki.warframe.com/w/Update_14#Update_14.9) | [forum](https://forums.warframe.com/topic/318500-update-1490/) | yes |
| 314 | 2014-10-02 | Hotfix 14.9.1 | [Update 14#Hotfix 14.9.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.9.1) | [forum](https://forums.warframe.com/topic/318912-hotfix-1491/) | no |
| 315 | 2014-10-03 | Hotfix 14.9.2 | [Update 14#Hotfix 14.9.2](https://wiki.warframe.com/w/Update_14#Hotfix_14.9.2) | [forum](https://forums.warframe.com/topic/319485-hotfix-1492/) | no |
| 316 | 2014-10-03 | Hotfix 14.9.2.1 | [Update 14#Hotfix 14.9.2.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.9.2.1) | [forum](https://forums.warframe.com/topic/319485-hotfix-1492/) | no |
| 317 | 2014-10-08 | Update 14.10 | [Update 14#Update 14.10](https://wiki.warframe.com/w/Update_14#Update_14.10) | [forum](https://forums.warframe.com/topic/321746-update-14100/) | yes |
| 318 | 2014-10-09 | Hotfix 14.10.1 | [Update 14#Hotfix 14.10.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.10.1) | [forum](https://forums.warframe.com/topic/322132-hotfix-14101/) | no |
| 319 | 2014-10-10 | Hotfix 14.10.2 | [Update 14#Hotfix 14.10.2](https://wiki.warframe.com/w/Update_14#Hotfix_14.10.2) | [forum](https://forums.warframe.com/topic/322655-hotfix-14102-141021/) | no |
| 320 | 2014-10-10 | Hotfix 14.10.2.1 | [Update 14#Hotfix 14.10.2.1](https://wiki.warframe.com/w/Update_14#Hotfix_14.10.2.1) | [forum](https://forums.warframe.com/topic/322655-hotfix-14102-141021/) | no |
| 321 | 2014-10-15 | Hotfix 14.10.3 | [Update 14#Hotfix 14.10.3](https://wiki.warframe.com/w/Update_14#Hotfix_14.10.3) | [forum](https://forums.warframe.com/topic/324763-hotfix-14103/) | yes |
| 322 | 2014-10-24 | Update 15.0 | [Update 15#Update 15.0](https://wiki.warframe.com/w/Update_15#Update_15.0) | [forum](https://forums.warframe.com/topic/328727-warframe-archwing/) | yes |
| 323 | 2014-10-24 | Hotfix 15.0.1 | [Update 15#Hotfix 15.0.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.0.1) | [forum](https://forums.warframe.com/topic/329586-hotfix-1501/) | yes |
| 324 | 2014-10-24 | Hotfix 15.0.2 | [Update 15#Hotfix 15.0.2](https://wiki.warframe.com/w/Update_15#Hotfix_15.0.2) | [forum](https://forums.warframe.com/topic/329893-hotfix-1502/) | no |
| 325 | 2014-10-24 | Hotfix 15.0.3 | [Update 15#Hotfix 15.0.3](https://wiki.warframe.com/w/Update_15#Hotfix_15.0.3) | [forum](https://forums.warframe.com/topic/330379-hotfix-1503/) | yes |
| 326 | 2014-10-25 | Hotfix 15.0.4 | [Update 15#Hotfix 15.0.4](https://wiki.warframe.com/w/Update_15#Hotfix_15.0.4) | [forum](https://forums.warframe.com/topic/331599-hotfix-1504/) | no |
| 327 | 2014-10-27 | Hotfix 15.0.5 | [Update 15#Hotfix 15.0.5](https://wiki.warframe.com/w/Update_15#Hotfix_15.0.5) | [forum](https://forums.warframe.com/topic/333619-hotfix-1505/) | yes |
| 328 | 2014-10-27 | Hotfix 15.0.6 | [Update 15#Hotfix 15.0.6](https://wiki.warframe.com/w/Update_15#Hotfix_15.0.6) | [forum](https://forums.warframe.com/topic/333871-hotfix-1506/) | no |
| 329 | 2014-10-28 | Hotfix 15.0.7 | [Update 15#Hotfix 15.0.7](https://wiki.warframe.com/w/Update_15#Hotfix_15.0.7) | [forum](https://forums.warframe.com/topic/334873-hotfix-1507/) | yes |
| 330 | 2014-10-29 | Hotfix 15.0.8 | [Update 15#Hotfix 15.0.8](https://wiki.warframe.com/w/Update_15#Hotfix_15.0.8) | [forum](https://forums.warframe.com/topic/335717-hotfix-1508/) | no |
| 331 | 2014-10-30 | Hotfix 15.0.9 | [Update 15#Hotfix 15.0.9](https://wiki.warframe.com/w/Update_15#Hotfix_15.0.9) | [forum](https://forums.warframe.com/topic/336430-hotfix-1509/) | no |
| 332 | 2014-11-05 | Update 15.1 | [Update 15#Update 15.1](https://wiki.warframe.com/w/Update_15#Update_15.1) | [forum](https://forums.warframe.com/topic/340143-update-151015101/) | yes |
| 333 | 2014-11-05 | Hotfix 15.1.0.1 | [Update 15#Hotfix 15.1.0.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.1.0.1) | [forum](https://forums.warframe.com/topic/340143-update-151015101/) | no |
| 334 | 2014-11-06 | Hotfix 15.1.1 | [Update 15#Hotfix 15.1.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.1.1) | [forum](https://forums.warframe.com/topic/340842-hotfix-1511/) | yes |
| 335 | 2014-11-08 | Hotfix 15.1.2 | [Update 15#Hotfix 15.1.2](https://wiki.warframe.com/w/Update_15#Hotfix_15.1.2) | [forum](https://forums.warframe.com/topic/341594-hotfix-1512/) | no |
| 336 | 2014-11-08 | Hotfix 15.1.3 | [Update 15#Hotfix 15.1.3](https://wiki.warframe.com/w/Update_15#Hotfix_15.1.3) | [forum](https://forums.warframe.com/topic/343682-hotfix-1513/) | no |
| 337 | 2014-11-13 | Update 15.2 | [Update 15#Update 15.2](https://wiki.warframe.com/w/Update_15#Update_15.2) | [forum](https://forums.warframe.com/topic/344505-update-1520/) | yes |
| 338 | 2014-11-14 | Hotfix 15.2.1 | [Update 15#Hotfix 15.2.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.2.1) | [forum](https://forums.warframe.com/topic/345935-hotfix-1521-1522/) | yes |
| 339 | 2014-11-14 | Hotfix 15.2.2 | [Update 15#Hotfix 15.2.2](https://wiki.warframe.com/w/Update_15#Hotfix_15.2.2) | [forum](https://forums.warframe.com/topic/345935-hotfix-1521-1522/) | no |
| 340 | 2014-11-20 | Update 15.3 | [Update 15#Update 15.3](https://wiki.warframe.com/w/Update_15#Update_15.3) | [forum](https://forums.warframe.com/topic/349166-update-1530/) | yes |
| 341 | 2014-11-20 | Hotfix 15.3.1 | [Update 15#Hotfix 15.3.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.3.1) | [forum](https://forums.warframe.com/topic/349380-hotfix-1531/) | no |
| 342 | 2014-11-21 | Hotfix 15.3.2 | [Update 15#Hotfix 15.3.2](https://wiki.warframe.com/w/Update_15#Hotfix_15.3.2) | [forum](https://forums.warframe.com/topic/349994-hotfix-1532/) | no |
| 343 | 2014-11-25 | Hotfix 15.3.3 | [Update 15#Hotfix 15.3.3](https://wiki.warframe.com/w/Update_15#Hotfix_15.3.3) | [forum](https://forums.warframe.com/topic/351670-hotfix-1533/) | yes |
| 344 | 2014-11-27 | Update 15.5 | [Update 15#Update 15.5](https://wiki.warframe.com/w/Update_15#Update_15.5) | [forum](https://forums.warframe.com/topic/352963-mesa-update/) | yes |
| 345 | 2014-11-27 | Hotfix 15.5.1 | [Update 15#Hotfix 15.5.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.5.1) | [forum](https://forums.warframe.com/topic/353150-hotfix-1551/) | no |
| 346 | 2014-11-27 | Hotfix 15.5.2 | [Update 15#Hotfix 15.5.2](https://wiki.warframe.com/w/Update_15#Hotfix_15.5.2) | [forum](https://forums.warframe.com/topic/353312-hotfix-1552/) | no |
| 347 | 2014-11-28 | Hotfix 15.5.3 | [Update 15#Hotfix 15.5.3](https://wiki.warframe.com/w/Update_15#Hotfix_15.5.3) | [forum](https://forums.warframe.com/topic/354003-hotfix-1553/) | yes |
| 348 | 2014-11-29 | Hotfix 15.5.4 | [Update 15#Hotfix 15.5.4](https://wiki.warframe.com/w/Update_15#Hotfix_15.5.4) | [forum](https://forums.warframe.com/topic/354796-hotfix-1554/) | no |
| 349 | 2014-12-01 | Hotfix 15.5.5 | [Update 15#Hotfix 15.5.5](https://wiki.warframe.com/w/Update_15#Hotfix_15.5.5) | [forum](https://forums.warframe.com/topic/356440-hotfix-1555/) | yes |
| 350 | 2014-12-02 | Hotfix 15.5.6 | [Update 15#Hotfix 15.5.6](https://wiki.warframe.com/w/Update_15#Hotfix_15.5.6) | [forum](https://forums.warframe.com/topic/357182-hotfix-1556/) | yes |
| 351 | 2014-12-03 | Hotfix 15.5.7 | [Update 15#Hotfix 15.5.7](https://wiki.warframe.com/w/Update_15#Hotfix_15.5.7) | [forum](https://forums.warframe.com/topic/357864-hotfix-155715571/) | yes |
| 352 | 2014-12-03 | Hotfix 15.5.7.1 | [Update 15#Hotfix 15.5.7.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.5.7.1) | [forum](https://forums.warframe.com/topic/357864-hotfix-155715571/) | no |
| 353 | 2014-12-05 | Hotfix 15.5.8 | [Update 15#Hotfix 15.5.8](https://wiki.warframe.com/w/Update_15#Hotfix_15.5.8) | [forum](https://forums.warframe.com/topic/359419-hotfix-1558/) | yes |
| 354 | 2014-12-08 | Hotfix 15.5.9 | [Update 15#Hotfix 15.5.9](https://wiki.warframe.com/w/Update_15#Hotfix_15.5.9) | [forum](https://forums.warframe.com/topic/361470-hotfix-1559/) | no |
| 355 | 2014-12-11 | Update 15.6 | [Update 15#Update 15.6](https://wiki.warframe.com/w/Update_15#Update_15.6) | [forum](https://forums.warframe.com/topic/363216-update-1560/) | yes |
| 356 | 2014-12-11 | Hotfix 15.6.1 | [Update 15#Hotfix 15.6.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.6.1) | [forum](https://forums.warframe.com/topic/363373-hotfix-1561/) | no |
| 357 | 2014-12-12 | Hotfix 15.6.2 | [Update 15#Hotfix 15.6.2](https://wiki.warframe.com/w/Update_15#Hotfix_15.6.2) | [forum](https://forums.warframe.com/topic/364042-hotfix-1562/) | yes |
| 358 | 2014-12-12 | Hotfix 15.6.3 | [Update 15#Hotfix 15.6.3](https://wiki.warframe.com/w/Update_15#Hotfix_15.6.3) | [forum](https://forums.warframe.com/topic/364174-hotfix-1563-15631/) | no |
| 359 | 2014-12-12 | Hotfix 15.6.3.1 | [Update 15#Hotfix 15.6.3.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.6.3.1) | [forum](https://forums.warframe.com/topic/364174-hotfix-1563-15631/) | no |
| 360 | 2014-12-12 | Hotfix 15.6.4 | [Update 15#Hotfix 15.6.4](https://wiki.warframe.com/w/Update_15#Hotfix_15.6.4) | [forum](https://forums.warframe.com/topic/364431-hotfix-1564/) | no |
| 361 | 2014-12-17 | Update 15.7 | [Update 15#Update 15.7](https://wiki.warframe.com/w/Update_15#Update_15.7) | [forum](https://forums.warframe.com/topic/367069-update-1570-nova-prime/) | yes |
| 362 | 2014-12-17 | Hotfix 15.7.1 | [Update 15#Hotfix 15.7.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.7.1) | [forum](https://forums.warframe.com/topic/367247-hotfix-1571/) | no |
| 363 | 2014-12-19 | Hotfix 15.7.2 | [Update 15#Hotfix 15.7.2](https://wiki.warframe.com/w/Update_15#Hotfix_15.7.2) | [forum](https://forums.warframe.com/topic/369418-update-1572-15721/) | yes |
| 364 | 2014-12-19 | Hotfix 15.7.2.1 | [Update 15#Hotfix 15.7.2.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.7.2.1) | [forum](https://forums.warframe.com/topic/369418-update-1572-15721/) | no |
| 365 | 2014-12-19 | Update 15.8 | [Update 15#Update 15.8](https://wiki.warframe.com/w/Update_15#Update_15.8) | [forum](https://forums.warframe.com/topic/369665-update-1580/) | no |
| 366 | 2014-12-20 | Hotfix 15.8.1 | [Update 15#Hotfix 15.8.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.8.1) | [forum](https://forums.warframe.com/topic/370424-hotfix-1581/) | no |
| 367 | 2015-01-08 | Update 15.9 | [Update 15#Update 15.9](https://wiki.warframe.com/w/Update_15#Update_15.9) | [forum](https://forums.warframe.com/topic/381637-update-159/) | yes |
| 368 | 2015-01-15 | Update 15.10 | [Update 15#Update 15.10](https://wiki.warframe.com/w/Update_15#Update_15.10) | [forum](https://forums.warframe.com/topic/385108-update-15100/) | yes |
| 369 | 2015-01-16 | Hotfix 15.10.1 | [Update 15#Hotfix 15.10.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.10.1) | [forum](https://forums.warframe.com/topic/385712-hotfix-15101/) | yes |
| 370 | 2015-01-16 | Hotfix 15.10.2 | [Update 15#Hotfix 15.10.2](https://wiki.warframe.com/w/Update_15#Hotfix_15.10.2) | [forum](https://forums.warframe.com/topic/386288-hotfix-15102/) | no |
| 371 | 2015-01-21 | Update 15.11 | [Update 15#Update 15.11](https://wiki.warframe.com/w/Update_15#Update_15.11) | [forum](https://forums.warframe.com/topic/388964-update-1511/) | yes |
| 372 | 2015-01-22 | Hotfix 15.11.1 | [Update 15#Hotfix 15.11.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.11.1) | [forum](https://forums.warframe.com/topic/389459-hotfix-15111/) | yes |
| 373 | 2015-01-23 | Hotfix 15.11.2 | [Update 15#Hotfix 15.11.2](https://wiki.warframe.com/w/Update_15#Hotfix_15.11.2) | [forum](https://forums.warframe.com/topic/390009-hotfix-15112/) | no |
| 374 | 2015-01-30 | Update 15.12 | [Update 15#Update 15.12](https://wiki.warframe.com/w/Update_15#Update_15.12) | [forum](https://forums.warframe.com/topic/393115-update-15120/) | yes |
| 375 | 2015-01-30 | Hotfix 15.12.2 | [Update 15#Hotfix 15.12.2](https://wiki.warframe.com/w/Update_15#Hotfix_15.12.2) | [forum](https://forums.warframe.com/topic/393586-hotfix-15122/) | no |
| 376 | 2015-01-31 | Hotfix 15.12.3 | [Update 15#Hotfix 15.12.3](https://wiki.warframe.com/w/Update_15#Hotfix_15.12.3) | [forum](https://forums.warframe.com/topic/393709-hotfix-15123/) | no |
| 377 | 2015-02-05 | Update 15.13 | [Update 15#Update 15.13](https://wiki.warframe.com/w/Update_15#Update_15.13) | [forum](https://forums.warframe.com/topic/396379-update-1513/) | yes |
| 378 | 2015-02-05 | Hotfix 15.13.1 | [Update 15#Hotfix 15.13.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.13.1) | [forum](https://forums.warframe.com/topic/396596-hotfix-15131/) | yes |
| 379 | 2015-02-05 | Hotfix 15.13.2 | [Update 15#Hotfix 15.13.2](https://wiki.warframe.com/w/Update_15#Hotfix_15.13.2) | [forum](https://forums.warframe.com/topic/396734-hotfix-15132/) | no |
| 380 | 2015-02-06 | Hotfix 15.13.3 | [Update 15#Hotfix 15.13.3](https://wiki.warframe.com/w/Update_15#Hotfix_15.13.3) | [forum](https://forums.warframe.com/topic/397107-hotfix-15133/) | no |
| 381 | 2015-02-06 | Hotfix 15.13.4 | [Update 15#Hotfix 15.13.4](https://wiki.warframe.com/w/Update_15#Hotfix_15.13.4) | [forum](https://forums.warframe.com/topic/397275-hotfix-15134/) | no |
| 382 | 2015-02-06 | Hotfix 15.13.5 | [Update 15#Hotfix 15.13.5](https://wiki.warframe.com/w/Update_15#Hotfix_15.13.5) | [forum](https://forums.warframe.com/topic/397584-hotfix-15135-survival-psa/) | no |
| 383 | 2015-02-07 | Hotfix 15.13.6 | [Update 15#Hotfix 15.13.6](https://wiki.warframe.com/w/Update_15#Hotfix_15.13.6) | [forum](https://forums.warframe.com/topic/398048-hotfix-15136/) | no |
| 384 | 2015-02-10 | Hotfix 15.13.7 | [Update 15#Hotfix 15.13.7](https://wiki.warframe.com/w/Update_15#Hotfix_15.13.7) | [forum](https://forums.warframe.com/topic/399446-hotfix-15137/) | yes |
| 385 | 2015-02-11 | Hotfix 15.13.8 | [Update 15#Hotfix 15.13.8](https://wiki.warframe.com/w/Update_15#Hotfix_15.13.8) | [forum](https://forums.warframe.com/topic/399959-hotfix-15138/) | no |
| 386 | 2015-02-12 | Update 15.14 | [Update 15#Update 15.14](https://wiki.warframe.com/w/Update_15#Update_15.14) | [forum](https://forums.warframe.com/topic/400568-update-15140/) | yes |
| 387 | 2015-02-14 | Hotfix 15.14.1 | [Update 15#Hotfix 15.14.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.14.1) | [forum](https://forums.warframe.com/topic/401520-hotfix-15141/) | no |
| 388 | 2015-02-18 | Update 15.15 | [Update 15#Update 15.15](https://wiki.warframe.com/w/Update_15#Update_15.15) | [forum](https://forums.warframe.com/topic/404349-update-1515-151501/) | no |
| 389 | 2015-02-18 | Hotfix 15.15.0.1 | [Update 15#Hotfix 15.15.0.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.15.0.1) | [forum](https://forums.warframe.com/topic/404349-update-1515-151501/) | yes |
| 390 | 2015-02-25 | Update 15.16 | [Update 15#Update 15.16](https://wiki.warframe.com/w/Update_15#Update_15.16) | [forum](https://forums.warframe.com/topic/408193-update-1516-tactical-alert/) | yes |
| 391 | 2015-02-26 | Hotfix 15.16.1 | [Update 15#Hotfix 15.16.1](https://wiki.warframe.com/w/Update_15#Hotfix_15.16.1) | [forum](https://forums.warframe.com/topic/408804-hotfix-15161/) | no |
| 392 | 2015-03-11 | Hotfix 15.16.2 | [Update 15#Hotfix 15.16.2](https://wiki.warframe.com/w/Update_15#Hotfix_15.16.2) | [forum](https://forums.warframe.com/topic/415936-hotfix-15162/) | no |
| 393 | 2015-03-19 | Update 16.0 | [Update 16#Update 16.0](https://wiki.warframe.com/w/Update_16#Update_16.0) | [forum](https://forums.warframe.com/topic/420448-warframe-sanctuary/) | yes |
| 394 | 2015-03-20 | Hotfix 16.0.1 | [Update 16#Hotfix 16.0.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.0.1) | [forum](https://forums.warframe.com/topic/421286-hotfix-1601/) | yes |
| 395 | 2015-03-21 | Hotfix 16.0.2 | [Update 16#Hotfix 16.0.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.0.2) | [forum](https://forums.warframe.com/index.php?/topic/421728-hotfix-1602/) | no |
| 396 | 2015-03-23 | Hotfix 16.0.3 | [Update 16#Hotfix 16.0.3](https://wiki.warframe.com/w/Update_16#Hotfix_16.0.3) | [forum](https://forums.warframe.com/topic/424333-hotfix-1603/) | yes |
| 397 | 2015-03-23 | Hotfix 16.0.4 | [Update 16#Hotfix 16.0.4](https://wiki.warframe.com/w/Update_16#Hotfix_16.0.4) | [forum](https://forums.warframe.com/topic/424657-hotfix-1604/) | no |
| 398 | 2015-03-25 | Update 16.1 | [Update 16#Update 16.1](https://wiki.warframe.com/w/Update_16#Update_16.1) | [forum](https://forums.warframe.com/topic/425416-update-161-volt-prime/) | yes |
| 399 | 2015-03-25 | Hotfix 16.1.1 | [Update 16#Hotfix 16.1.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.1.1) | [forum](https://forums.warframe.com/topic/425719-hotfix-1611/) | no |
| 400 | 2015-03-25 | Hotfix 16.1.2 | [Update 16#Hotfix 16.1.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.1.2) | [forum](https://forums.warframe.com/topic/426353-hotfix-1612-anniversary-gifts/) | no |
| 401 | 2015-03-26 | Hotfix 16.1.3 | [Update 16#Hotfix 16.1.3](https://wiki.warframe.com/w/Update_16#Hotfix_16.1.3) | [forum](https://forums.warframe.com/topic/427542-hotfix-1613/) | yes |
| 402 | 2015-03-27 | Hotfix 16.1.4 | [Update 16#Hotfix 16.1.4](https://wiki.warframe.com/w/Update_16#Hotfix_16.1.4) | [forum](https://forums.warframe.com/topic/428325-hotfix-1614/) | no |
| 403 | 2015-03-29 | Hotfix 16.1.4.1 | [Update 16#Hotfix 16.1.4.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.1.4.1) | [forum](https://forums.warframe.com/topic/428325-hotfix-1614/) | no |
| 404 | 2015-03-31 | Hotfix 16.1.5 | [Update 16#Hotfix 16.1.5](https://wiki.warframe.com/w/Update_16#Hotfix_16.1.5) | [forum](https://forums.warframe.com/topic/430816-hotfix-1615/) | no |
| 405 | 2015-03-31 | Hotfix 16.1.6 | [Update 16#Hotfix 16.1.6](https://wiki.warframe.com/w/Update_16#Hotfix_16.1.6) | [forum](https://forums.warframe.com/topic/431380-hotfix-1616/) | no |
| 406 | 2015-04-01 | Update 16.2 | [Update 16#Update 16.2](https://wiki.warframe.com/w/Update_16#Update_16.2) | [forum](https://forums.warframe.com/topic/432384-update-162/) | yes |
| 407 | 2015-04-06 | Hotfix 16.2.1 | [Update 16#Hotfix 16.2.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.2.1) | [forum](https://forums.warframe.com/topic/435632-hotfix-1621/) | yes |
| 408 | 2015-04-07 | Hotfix 16.2.2 | [Update 16#Hotfix 16.2.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.2.2) | [forum](https://forums.warframe.com/topic/436486-hotfix-1622/) | no |
| 409 | 2015-04-09 | Update 16.3 | [Update 16#Update 16.3](https://wiki.warframe.com/w/Update_16#Update_16.3) | [forum](https://forums.warframe.com/topic/437166-update-163-the-new-protocols/) | yes |
| 410 | 2015-04-10 | Hotfix 16.3.1 | [Update 16#Hotfix 16.3.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.3.1) | [forum](https://forums.warframe.com/topic/438351-hotfix-1631-16311-tactical-alert/) | no |
| 411 | 2015-04-10 | Hotfix 16.3.1.1 | [Update 16#Hotfix 16.3.1.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.3.1.1) | [forum](https://forums.warframe.com/topic/438351-hotfix-1631-16311-tactical-alert/) | no |
| 412 | 2015-04-10 | Hotfix 16.3.1.2 | [Update 16#Hotfix 16.3.1.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.3.1.2) | [forum](https://forums.warframe.com/topic/438351-hotfix-1631-16311-tactical-alert/) | no |
| 413 | 2015-04-13 | Hotfix 16.3.3 | [Update 16#Hotfix 16.3.3](https://wiki.warframe.com/w/Update_16#Hotfix_16.3.3) | [forum](https://forums.warframe.com/topic/441719-hotfix-1633-16331/) | yes |
| 414 | 2015-04-14 | Hotfix 16.3.2 | [Update 16#Hotfix 16.3.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.3.2) | [forum](https://forums.warframe.com/topic/440564-hotfix-1632/) | no |
| 415 | 2015-04-15 | Hotfix 16.3.3.1 | [Update 16#Hotfix 16.3.3.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.3.3.1) | [forum](https://forums.warframe.com/topic/441719-hotfix-1633-16331/) | no |
| 416 | 2015-04-16 | Hotfix 16.3.4 | [Update 16#Hotfix 16.3.4](https://wiki.warframe.com/w/Update_16#Hotfix_16.3.4) | [forum](https://forums.warframe.com/topic/442256-hotfix-1634/) | no |
| 417 | 2015-04-17 | Hotfix 16.3.5 | [Update 16#Hotfix 16.3.5](https://wiki.warframe.com/w/Update_16#Hotfix_16.3.5) | [forum](https://forums.warframe.com/topic/442724-hotfix-1635/) | no |
| 418 | 2015-04-23 | Update 16.4 | [Update 16#Update 16.4](https://wiki.warframe.com/w/Update_16#Update_16.4) | [forum](https://forums.warframe.com/topic/445957-update-164/) | yes |
| 419 | 2015-04-23 | Hotfix 16.4.1 | [Update 16#Hotfix 16.4.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.4.1) | [forum](https://forums.warframe.com/topic/446172-hotfix-1641-false-profits-psa/) | no |
| 420 | 2015-04-24 | Hotfix 16.4.2 | [Update 16#Hotfix 16.4.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.4.2) | [forum](https://forums.warframe.com/topic/446244-hotfix-1642/) | no |
| 421 | 2015-04-24 | Hotfix 16.4.3 | [Update 16#Hotfix 16.4.3](https://wiki.warframe.com/w/Update_16#Hotfix_16.4.3) | [forum](https://forums.warframe.com/topic/446817-hotfix-1643-credit-reimbursement-2/) | no |
| 422 | 2015-04-28 | Hotfix 16.4.4 | [Update 16#Hotfix 16.4.4](https://wiki.warframe.com/w/Update_16#Hotfix_16.4.4) | [forum](https://forums.warframe.com/topic/449323-hotfix-1644-16441/) | yes |
| 423 | 2015-04-28 | Hotfix 16.4.4.1 | [Update 16#Hotfix 16.4.4.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.4.4.1) | [forum](https://forums.warframe.com/topic/449323-hotfix-1644-16441/) | no |
| 424 | 2015-05-06 | Hotfix 16.4.5 | [Update 16#Hotfix 16.4.5](https://wiki.warframe.com/w/Update_16#Hotfix_16.4.5) | [forum](https://forums.warframe.com/topic/453342-hotfix-1645-16451-16452/) | yes |
| 425 | 2015-05-06 | Hotfix 16.4.5.1 | [Update 16#Hotfix 16.4.5.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.4.5.1) | [forum](https://forums.warframe.com/topic/453342-hotfix-1645-16451-16452/) | no |
| 426 | 2015-05-07 | Hotfix 16.4.5.2 | [Update 16#Hotfix 16.4.5.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.4.5.2) | [forum](https://forums.warframe.com/topic/453342-hotfix-1645-16451-16452/) | no |
| 427 | 2015-05-12 | Update 16.5 | [Update 16#Update 16.5](https://wiki.warframe.com/w/Update_16#Update_16.5) | [forum](https://forums.warframe.com/topic/455995-update-165-tubemen-of-regor/) | yes |
| 428 | 2015-05-12 | Hotfix 16.5.1 | [Update 16#Hotfix 16.5.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.5.1) | [forum](https://forums.warframe.com/topic/456211-hotfix-1651/) | no |
| 429 | 2015-05-13 | Hotfix 16.5.2 | [Update 16#Hotfix 16.5.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.5.2) | [forum](https://forums.warframe.com/topic/456875-hotfix-1652/) | yes |
| 430 | 2015-05-13 | Hotfix 16.5.3 | [Update 16#Hotfix 16.5.3](https://wiki.warframe.com/w/Update_16#Hotfix_16.5.3) | [forum](https://forums.warframe.com/topic/457163-hotfix-1653/) | no |
| 431 | 2015-05-14 | Hotfix 16.5.4 | [Update 16#Hotfix 16.5.4](https://wiki.warframe.com/w/Update_16#Hotfix_16.5.4) | [forum](https://forums.warframe.com/topic/457698-hotfix-1654/) | no |
| 432 | 2015-05-14 | Hotfix 16.5.5 | [Update 16#Hotfix 16.5.5](https://wiki.warframe.com/w/Update_16#Hotfix_16.5.5) | [forum](https://forums.warframe.com/topic/457936-hotfix-1655/) | no |
| 433 | 2015-05-19 | Hotfix 16.5.6 | [Update 16#Hotfix 16.5.6](https://wiki.warframe.com/w/Update_16#Hotfix_16.5.6) | [forum](https://forums.warframe.com/topic/461080-hotfix-1656/) | yes |
| 434 | 2015-05-19 | Hotfix 16.5.7 | [Update 16#Hotfix 16.5.7](https://wiki.warframe.com/w/Update_16#Hotfix_16.5.7) | [forum](https://forums.warframe.com/topic/461161-hotfix-1657/) | no |
| 435 | 2015-05-20 | Hotfix 16.5.8 | [Update 16#Hotfix 16.5.8](https://wiki.warframe.com/w/Update_16#Hotfix_16.5.8) | [forum](https://forums.warframe.com/topic/461583-hotfix-1658/) | no |
| 436 | 2015-05-21 | Hotfix 16.5.9 | [Update 16#Hotfix 16.5.9](https://wiki.warframe.com/w/Update_16#Hotfix_16.5.9) | [forum](https://forums.warframe.com/topic/462202-hotfix-1659/) | no |
| 437 | 2015-05-27 | Update 16.6 | [Update 16#Update 16.6](https://wiki.warframe.com/w/Update_16#Update_16.6) | [forum](https://forums.warframe.com/topic/465618-update-1660/) | yes |
| 438 | 2015-05-28 | Hotfix 16.6.1 | [Update 16#Hotfix 16.6.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.6.1) | [forum](https://forums.warframe.com/topic/466144-hotfix-1661/) | yes |
| 439 | 2015-05-28 | Hotfix 16.6.2 | [Update 16#Hotfix 16.6.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.6.2) | [forum](https://forums.warframe.com/topic/466273-hotfix-1662/) | no |
| 440 | 2015-05-29 | Hotfix 16.6.3 | [Update 16#Hotfix 16.6.3](https://wiki.warframe.com/w/Update_16#Hotfix_16.6.3) | [forum](https://forums.warframe.com/topic/466778-update-1663/) | no |
| 441 | 2015-06-04 | Update 16.7 | [Update 16#Update 16.7](https://wiki.warframe.com/w/Update_16#Update_16.7) | [forum](https://forums.warframe.com/topic/469825-update-167/) | yes |
| 442 | 2015-06-04 | Hotfix 16.7.1 | [Update 16#Hotfix 16.7.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.7.1) | [forum](https://forums.warframe.com/topic/469972-hotfix-1671/) | no |
| 443 | 2015-06-05 | Hotfix 16.7.2 | [Update 16#Hotfix 16.7.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.7.2) | [forum](https://forums.warframe.com/topic/470391-hotfix-1672/) | no |
| 444 | 2015-06-10 | Update 16.8 | [Update 16#Update 16.8](https://wiki.warframe.com/w/Update_16#Update_16.8) | [forum](https://forums.warframe.com/topic/473028-update-1680/) | yes |
| 445 | 2015-06-10 | Hotfix 16.8.1 | [Update 16#Hotfix 16.8.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.8.1) | [forum](https://forums.warframe.com/topic/473134-hotfix-1681-1682/) | no |
| 446 | 2015-06-11 | Hotfix 16.8.2 | [Update 16#Hotfix 16.8.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.8.2) | [forum](https://forums.warframe.com/topic/473134-hotfix-1681-1682/) | no |
| 447 | 2015-06-12 | Hotfix 16.8.3 | [Update 16#Hotfix 16.8.3](https://wiki.warframe.com/w/Update_16#Hotfix_16.8.3) | [forum](https://forums.warframe.com/topic/474057-hotfix-1683/) | no |
| 448 | 2015-06-15 | Hotfix 16.8.4 | [Update 16#Hotfix 16.8.4](https://wiki.warframe.com/w/Update_16#Hotfix_16.8.4) | [forum](https://forums.warframe.com/topic/475491-hotfix-1684/) | no |
| 449 | 2015-06-17 | Update 16.9 | [Update 16#Update 16.9](https://wiki.warframe.com/w/Update_16#Update_16.9) | [forum](https://forums.warframe.com/topic/476490-update-1690/) | yes |
| 450 | 2015-06-17 | Hotfix 16.9.1 | [Update 16#Hotfix 16.9.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.9.1) | [forum](https://forums.warframe.com/topic/476545-hotfix-1691-16911/) | yes |
| 451 | 2015-06-18 | Hotfix 16.9.1.1 | [Update 16#Hotfix 16.9.1.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.9.1.1) | [forum](https://forums.warframe.com/topic/476545-hotfix-1691-16911/) | no |
| 452 | 2015-06-19 | Hotfix 16.9.2 | [Update 16#Hotfix 16.9.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.9.2) | [forum](https://forums.warframe.com/topic/477700-hotfix-1692-16921/) | no |
| 453 | 2015-06-19 | Hotfix 16.9.2.1 | [Update 16#Hotfix 16.9.2.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.9.2.1) | [forum](https://forums.warframe.com/topic/477700-hotfix-1692-16921/) | no |
| 454 | 2015-06-19 | Hotfix 16.9.3 | [Update 16#Hotfix 16.9.3](https://wiki.warframe.com/w/Update_16#Hotfix_16.9.3) | [forum](https://forums.warframe.com/topic/477906-hotfix-1693/) | yes |
| 455 | 2015-06-22 | Hotfix 16.9.4 | [Update 16#Hotfix 16.9.4](https://wiki.warframe.com/w/Update_16#Hotfix_16.9.4) | [forum](https://forums.warframe.com/topic/479235-hotfix-1694/) | no |
| 456 | 2015-06-25 | Update 16.10 | [Update 16#Update 16.10](https://wiki.warframe.com/w/Update_16#Update_16.10) | [forum](https://forums.warframe.com/topic/480637-update-16100/) | yes |
| 457 | 2015-06-26 | Hotfix 16.10.1 | [Update 16#Hotfix 16.10.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.10.1) | [forum](https://forums.warframe.com/topic/481160-hotfix-16101/) | yes |
| 458 | 2015-07-02 | Hotfix 16.10.2 | [Update 16#Hotfix 16.10.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.10.2) | [forum](https://forums.warframe.com/topic/484099-hotfix-16102/) | yes |
| 459 | 2015-07-07 | Update 16.11 | [Update 16#Update 16.11](https://wiki.warframe.com/w/Update_16#Update_16.11) | [forum](https://forums.warframe.com/topic/486216-update-1611-ash-prime-hotfix-16111/) | yes |
| 460 | 2015-07-07 | Hotfix 16.11.1 | [Update 16#Hotfix 16.11.1](https://wiki.warframe.com/w/Update_16#Hotfix_16.11.1) | [forum](https://forums.warframe.com/topic/486216-update-1611-ash-prime-hotfix-16111/) | no |
| 461 | 2015-07-08 | Hotfix 16.11.2 | [Update 16#Hotfix 16.11.2](https://wiki.warframe.com/w/Update_16#Hotfix_16.11.2) | [forum](https://forums.warframe.com/topic/486780-hotfix-16112/) | no |
| 462 | 2015-07-10 | Hotfix 16.11.3 | [Update 16#Hotfix 16.11.3](https://wiki.warframe.com/w/Update_16#Hotfix_16.11.3) | [forum](https://forums.warframe.com/topic/488018-hotfix-16113/) | no |
| 463 | 2015-07-10 | Hotfix 16.11.4 | [Update 16#Hotfix 16.11.4](https://wiki.warframe.com/w/Update_16#Hotfix_16.11.4) | [forum](https://forums.warframe.com/topic/488176-hotfix-16114/) | no |
| 464 | 2015-07-15 | Hotfix 16.11.5 | [Update 16#Hotfix 16.11.5](https://wiki.warframe.com/w/Update_16#Hotfix_16.11.5) | [forum](https://forums.warframe.com/topic/490942-hotfix-16115/) | no |
| 465 | 2015-07-31 | Update 17.0 | [Update 17#Update 17.0](https://wiki.warframe.com/w/Update_17#Update_17.0) | [forum](https://forums.warframe.com/topic/498793-update-17-echoes-of-the-sentient/) | yes |
| 466 | 2015-07-31 | Hotfix 17.0.1 | [Update 17#Hotfix 17.0.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.0.1) | [forum](https://forums.warframe.com/topic/499137-hotfix-1701/) | no |
| 467 | 2015-07-31 | Hotfix 17.0.2 | [Update 17#Hotfix 17.0.2](https://wiki.warframe.com/w/Update_17#Hotfix_17.0.2) | [forum](https://forums.warframe.com/topic/499470-hotfix-1702/) | yes |
| 468 | 2015-08-04 | Hotfix 17.0.3 | [Update 17#Hotfix 17.0.3](https://wiki.warframe.com/w/Update_17#Hotfix_17.0.3) | [forum](https://forums.warframe.com/topic/503583-hotfix-1703/) | yes |
| 469 | 2015-08-06 | Hotfix 17.0.4 | [Update 17#Hotfix 17.0.4](https://wiki.warframe.com/w/Update_17#Hotfix_17.0.4) | [forum](https://forums.warframe.com/topic/504855-hotfix-1704/) | no |
| 470 | 2015-08-07 | Hotfix 17.0.5 | [Update 17#Hotfix 17.0.5](https://wiki.warframe.com/w/Update_17#Hotfix_17.0.5) | [forum](https://forums.warframe.com/topic/505953-hotfix-1705/) | yes |
| 471 | 2015-08-12 | Update 17.1 | [Update 17#Update 17.1](https://wiki.warframe.com/w/Update_17#Update_17.1) | [forum](https://forums.warframe.com/topic/509640-update-1710-1714/) | yes |
| 472 | 2015-08-12 | Hotfix 17.1.1 | [Update 17#Hotfix 17.1.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.1.1) | [forum](https://forums.warframe.com/topic/509640-update-1710-1714/) | no |
| 473 | 2015-08-12 | Hotfix 17.1.2 | [Update 17#Hotfix 17.1.2](https://wiki.warframe.com/w/Update_17#Hotfix_17.1.2) | [forum](https://forums.warframe.com/topic/509640-update-1710-1714/) | no |
| 474 | 2015-08-13 | Hotfix 17.1.3 | [Update 17#Hotfix 17.1.3](https://wiki.warframe.com/w/Update_17#Hotfix_17.1.3) | [forum](https://forums.warframe.com/topic/509640-update-1710-1714/) | no |
| 475 | 2015-08-13 | Hotfix 17.1.4 | [Update 17#Hotfix 17.1.4](https://wiki.warframe.com/w/Update_17#Hotfix_17.1.4) | [forum](https://forums.warframe.com/topic/509640-update-1710-1714/) | no |
| 476 | 2015-08-14 | Hotfix 17.1.5 | [Update 17#Hotfix 17.1.5](https://wiki.warframe.com/w/Update_17#Hotfix_17.1.5) | [forum](https://forums.warframe.com/topic/511107-hotfix-1715/) | yes |
| 477 | 2015-08-19 | Update 17.2 | [Update 17#Update 17.2](https://wiki.warframe.com/w/Update_17#Update_17.2) | [forum](https://forums.warframe.com/topic/514266-update-172/) | yes |
| 478 | 2015-08-20 | Hotfix 17.2.1 | [Update 17#Hotfix 17.2.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.2.1) | [forum](https://forums.warframe.com/topic/514816-hotfix-1721/) | yes |
| 479 | 2015-08-21 | Hotfix 17.2.2 | [Update 17#Hotfix 17.2.2](https://wiki.warframe.com/w/Update_17#Hotfix_17.2.2) | [forum](https://forums.warframe.com/topic/515298-hotfix-1722/) | no |
| 480 | 2015-08-24 | Hotfix 17.2.3 | [Update 17#Hotfix 17.2.3](https://wiki.warframe.com/w/Update_17#Hotfix_17.2.3) | [forum](https://forums.warframe.com/topic/517129-hotfix-1723/) | no |
| 481 | 2015-08-26 | Update 17.2.4 | [Update 17#Update 17.2.4](https://wiki.warframe.com/w/Update_17#Update_17.2.4) | [forum](https://forums.warframe.com/topic/518275-update-1724/) | yes |
| 482 | 2015-08-27 | Hotfix 17.2.5 | [Update 17#Hotfix 17.2.5](https://wiki.warframe.com/w/Update_17#Hotfix_17.2.5) | [forum](https://forums.warframe.com/topic/518911-hotfix-1725/) | yes |
| 483 | 2015-08-28 | Hotfix 17.2.6 | [Update 17#Hotfix 17.2.6](https://wiki.warframe.com/w/Update_17#Hotfix_17.2.6) | [forum](https://forums.warframe.com/topic/519498-hotfix-1726/) | no |
| 484 | 2015-09-02 | Update 17.3 | [Update 17#Update 17.3](https://wiki.warframe.com/w/Update_17#Update_17.3) | [forum](https://forums.warframe.com/topic/521781-update-1730/) | yes |
| 485 | 2015-09-04 | Hotfix 17.3.1 | [Update 17#Hotfix 17.3.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.3.1) | [forum](https://forums.warframe.com/topic/522855-hotfix-1731/) | yes |
| 486 | 2015-09-09 | Update 17.4 | [Update 17#Update 17.4](https://wiki.warframe.com/w/Update_17#Update_17.4) | [forum](https://forums.warframe.com/topic/525957-update-1740/) | yes |
| 487 | 2015-09-10 | Hotfix 17.4.1 | [Update 17#Hotfix 17.4.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.4.1) | [forum](https://forums.warframe.com/topic/526292-hotfix-1741/) | no |
| 488 | 2015-09-11 | Hotfix 17.4.2 | [Update 17#Hotfix 17.4.2](https://wiki.warframe.com/w/Update_17#Hotfix_17.4.2) | [forum](https://forums.warframe.com/topic/526883-hotfix-1742/) | yes |
| 489 | 2015-09-16 | Hotfix 17.4.3 | [Update 17#Hotfix 17.4.3](https://wiki.warframe.com/w/Update_17#Hotfix_17.4.3) | [forum](https://forums.warframe.com/topic/529270-hotfix-1743/) | yes |
| 490 | 2015-09-17 | Hotfix 17.4.4 | [Update 17#Hotfix 17.4.4](https://wiki.warframe.com/w/Update_17#Hotfix_17.4.4) | [forum](https://forums.warframe.com/topic/529758-hotfix-1744/) | no |
| 491 | 2015-09-23 | Update 17.4.5 | [Update 17#Update 17.4.5](https://wiki.warframe.com/w/Update_17#Update_17.4.5) | [forum](https://forums.warframe.com/topic/532623-update-1745/) | yes |
| 492 | 2015-10-01 | Update 17.5 | [Update 17#Update 17.5](https://wiki.warframe.com/w/Update_17#Update_17.5) | [forum](https://forums.warframe.com/topic/536207-update-175-the-jordas-precept-hotfix-1751/) | yes |
| 493 | 2015-10-01 | Hotfix 17.5.1 | [Update 17#Hotfix 17.5.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.5.1) | [forum](https://forums.warframe.com/topic/536207-update-175-the-jordas-precept-hotfix-1751/) | no |
| 494 | 2015-10-01 | Hotfix 17.5.2 | [Update 17#Hotfix 17.5.2](https://wiki.warframe.com/w/Update_17#Hotfix_17.5.2) | [forum](https://forums.warframe.com/topic/536441-hotfix-1752/) | no |
| 495 | 2015-10-02 | Hotfix 17.5.3 | [Update 17#Hotfix 17.5.3](https://wiki.warframe.com/w/Update_17#Hotfix_17.5.3) | [forum](https://forums.warframe.com/topic/536870-hotfix-1753/) | yes |
| 496 | 2015-10-02 | Hotfix 17.5.4 | [Update 17#Hotfix 17.5.4](https://wiki.warframe.com/w/Update_17#Hotfix_17.5.4) | [forum](https://forums.warframe.com/topic/537213-hotfix-1754/) | yes |
| 497 | 2015-10-05 | Hotfix 17.5.5 | [Update 17#Hotfix 17.5.5](https://wiki.warframe.com/w/Update_17#Hotfix_17.5.5) | [forum](https://forums.warframe.com/topic/539640-hotfix-1755/) | yes |
| 498 | 2015-10-06 | Update 17.6 | [Update 17#Update 17.6](https://wiki.warframe.com/w/Update_17#Update_17.6) | [forum](https://forums.warframe.com/topic/540178-update-176-trinity-prime/) | no |
| 499 | 2015-10-07 | Hotfix 17.6.1 | [Update 17#Hotfix 17.6.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.6.1) | [forum](https://forums.warframe.com/topic/540998-hotfix-1761/) | no |
| 500 | 2015-10-08 | Hotfix 17.6.2 | [Update 17#Hotfix 17.6.2](https://wiki.warframe.com/w/Update_17#Hotfix_17.6.2) | [forum](https://forums.warframe.com/topic/541693-hotfix-1762/) | yes |
| 501 | 2015-10-14 | Update 17.7 | [Update 17#Update 17.7](https://wiki.warframe.com/w/Update_17#Update_17.7) | [forum](https://forums.warframe.com/topic/545312-update-177/) | no |
| 502 | 2015-10-15 | Hotfix 17.7.1 | [Update 17#Hotfix 17.7.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.7.1) | [forum](https://forums.warframe.com/topic/545730-hotfix-1771/) | no |
| 503 | 2015-10-21 | Update 17.8 | [Update 17#Update 17.8](https://wiki.warframe.com/w/Update_17#Update_17.8) | [forum](https://forums.warframe.com/topic/549118-update-1780/) | yes |
| 504 | 2015-10-22 | Hotfix 17.8.1 | [Update 17#Hotfix 17.8.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.8.1) | [forum](https://forums.warframe.com/topic/549685-hotfix-1781/) | yes |
| 505 | 2015-10-28 | Update 17.9 | [Update 17#Update 17.9](https://wiki.warframe.com/w/Update_17#Update_17.9) | [forum](https://forums.warframe.com/topic/552544-update-1790/) | yes |
| 506 | 2015-10-29 | Update 17.9.1 | [Update 17#Update 17.9.1](https://wiki.warframe.com/w/Update_17#Update_17.9.1) | [forum](https://forums.warframe.com/topic/553319-update-1791/) | no |
| 507 | 2015-10-30 | Hotfix 17.9.2 | [Update 17#Hotfix 17.9.2](https://wiki.warframe.com/w/Update_17#Hotfix_17.9.2) | [forum](https://forums.warframe.com/topic/553920-hotfix-1792/) | no |
| 508 | 2015-11-04 | Update 17.10 | [Update 17#Update 17.10](https://wiki.warframe.com/w/Update_17#Update_17.10) | [forum](https://forums.warframe.com/topic/556384-update-17100/) | yes |
| 509 | 2015-11-05 | Hotfix 17.10.1 | [Update 17#Hotfix 17.10.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.10.1) | [forum](https://forums.warframe.com/topic/556984-hotfix-17101/) | yes |
| 510 | 2015-11-09 | Hotfix 17.10.2 | [Update 17#Hotfix 17.10.2](https://wiki.warframe.com/w/Update_17#Hotfix_17.10.2) | [forum](https://forums.warframe.com/topic/558838-hotfix-17102-17103/) | no |
| 511 | 2015-11-09 | Hotfix 17.10.3 | [Update 17#Hotfix 17.10.3](https://wiki.warframe.com/w/Update_17#Hotfix_17.10.3) | [forum](https://forums.warframe.com/topic/558838-hotfix-17102-17103/) | no |
| 512 | 2015-11-10 | Hotfix 17.10.4 | [Update 17#Hotfix 17.10.4](https://wiki.warframe.com/w/Update_17#Hotfix_17.10.4) | [forum](https://forums.warframe.com/topic/559239-hotfix-17104/) | yes |
| 513 | 2015-11-12 | Update 17.11 | [Update 17#Update 17.11](https://wiki.warframe.com/w/Update_17#Update_17.11) | [forum](https://forums.warframe.com/topic/560104-update-17110-171101/) | yes |
| 514 | 2015-11-12 | Hotfix 17.11.0.1 | [Update 17#Hotfix 17.11.0.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.11.0.1) | [forum](https://forums.warframe.com/topic/560104-update-17110-171101/) | no |
| 515 | 2015-11-13 | Hotfix 17.11.1 | [Update 17#Hotfix 17.11.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.11.1) | [forum](https://forums.warframe.com/topic/560373-hotfix-17111/) | no |
| 516 | 2015-11-25 | Update 17.12 | [Update 17#Update 17.12](https://wiki.warframe.com/w/Update_17#Update_17.12) | [forum](https://forums.warframe.com/topic/564564-update-17120/) | no |
| 517 | 2015-11-25 | Hotfix 17.12.1 | [Update 17#Hotfix 17.12.1](https://wiki.warframe.com/w/Update_17#Hotfix_17.12.1) | [forum](https://forums.warframe.com/topic/564757-hotfix-17121/) | no |
| 518 | 2015-12-03 | Update 18.0 | [Update 18#Update 18.0](https://wiki.warframe.com/w/Update_18#Update_18.0) | [forum](https://forums.warframe.com/topic/568455-update-18-the-second-dream/) | yes |
| 519 | 2015-12-03 | Hotfix 18.0.1 | [Update 18#Hotfix 18.0.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.0.1) | [forum](https://forums.warframe.com/topic/568729-hotfix-1801/) | no |
| 520 | 2015-12-04 | Hotfix 18.0.2 | [Update 18#Hotfix 18.0.2](https://wiki.warframe.com/w/Update_18#Hotfix_18.0.2) | [forum](https://forums.warframe.com/topic/570056-hotfix-1802/) | yes |
| 521 | 2015-12-05 | Hotfix 18.0.3 | [Update 18#Hotfix 18.0.3](https://wiki.warframe.com/w/Update_18#Hotfix_18.0.3) | [forum](https://forums.warframe.com/topic/571190-hotfix-1803/) | no |
| 522 | 2015-12-08 | Hotfix 18.0.4 | [Update 18#Hotfix 18.0.4](https://wiki.warframe.com/w/Update_18#Hotfix_18.0.4) | [forum](https://forums.warframe.com/topic/573860-hotfix-18041-spoilers/) | no |
| 523 | 2015-12-08 | Hotfix 18.0.4.1 | [Update 18#Hotfix 18.0.4.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.0.4.1) | [forum](https://forums.warframe.com/topic/573860-hotfix-18041-spoilers/) | no |
| 524 | 2015-12-08 | Hotfix 18.0.5 | [Update 18#Hotfix 18.0.5](https://wiki.warframe.com/w/Update_18#Hotfix_18.0.5) | [forum](https://forums.warframe.com/topic/574103-hotfix-1805-spoilers/) | yes |
| 525 | 2015-12-09 | Hotfix 18.0.6 | [Update 18#Hotfix 18.0.6](https://wiki.warframe.com/w/Update_18#Hotfix_18.0.6) | [forum](https://forums.warframe.com/topic/574983-hotfix-1806-18061-spoilers/) | yes |
| 526 | 2015-12-09 | Hotfix 18.0.6.1 | [Update 18#Hotfix 18.0.6.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.0.6.1) | [forum](https://forums.warframe.com/topic/574983-hotfix-1806-18061-spoilers/) | no |
| 527 | 2015-12-11 | Hotfix 18.0.7 | [Update 18#Hotfix 18.0.7](https://wiki.warframe.com/w/Update_18#Hotfix_18.0.7) | [forum](https://forums.warframe.com/topic/576214-hotfix-1807-spoilers/) | no |
| 528 | 2015-12-11 | Hotfix 18.0.8 | [Update 18#Hotfix 18.0.8](https://wiki.warframe.com/w/Update_18#Hotfix_18.0.8) | [forum](https://forums.warframe.com/topic/576435-hotfix-1808-spoilers/) | no |
| 529 | 2015-12-16 | Update 18.1 | [Update 18#Update 18.1](https://wiki.warframe.com/w/Update_18#Update_18.1) | [forum](https://forums.warframe.com/topic/579670-update-1810-spoilers/) | yes |
| 530 | 2015-12-16 | Hotfix 18.1.1 | [Update 18#Hotfix 18.1.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.1.1) | [forum](https://forums.warframe.com/topic/579777-hotfix-1811-spoilers/) | no |
| 531 | 2015-12-16 | Hotfix 18.1.2 | [Update 18#Hotfix 18.1.2](https://wiki.warframe.com/w/Update_18#Hotfix_18.1.2) | [forum](https://forums.warframe.com/topic/579874-hotfix-1812-spoilers/) | no |
| 532 | 2015-12-18 | Hotfix 18.1.3 | [Update 18#Hotfix 18.1.3](https://wiki.warframe.com/w/Update_18#Hotfix_18.1.3) | [forum](https://forums.warframe.com/topic/581009-hotfix-1813-spoilers/) | no |
| 533 | 2015-12-18 | Hotfix 18.1.3.1 | [Update 18#Hotfix 18.1.3.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.1.3.1) | [forum](https://forums.warframe.com/topic/581249-hotfix-18131/) | no |
| 534 | 2015-12-21 | Hotfix 18.1.4 | [Update 18#Hotfix 18.1.4](https://wiki.warframe.com/w/Update_18#Hotfix_18.1.4) | [forum](https://forums.warframe.com/topic/582957-hotfix-1814-spoilers/) | no |
| 535 | 2016-01-05 | Update 18.2 | [Update 18#Update 18.2](https://wiki.warframe.com/w/Update_18#Update_18.2) | [forum](https://forums.warframe.com/topic/590253-update-1820/) | yes |
| 536 | 2016-01-05 | Hotfix 18.2.1 | [Update 18#Hotfix 18.2.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.2.1) | [forum](https://forums.warframe.com/topic/590417-hotfix-1821/) | no |
| 537 | 2016-01-07 | Hotfix 18.2.2 | [Update 18#Hotfix 18.2.2](https://wiki.warframe.com/w/Update_18#Hotfix_18.2.2) | [forum](https://forums.warframe.com/topic/591319-hotfix-1822/) | no |
| 538 | 2016-01-08 | Hotfix 18.2.3 | [Update 18#Hotfix 18.2.3](https://wiki.warframe.com/w/Update_18#Hotfix_18.2.3) | [forum](https://forums.warframe.com/topic/591655-hotfix-1823/) | no |
| 539 | 2016-01-08 | Hotfix 18.2.4 | [Update 18#Hotfix 18.2.4](https://wiki.warframe.com/w/Update_18#Hotfix_18.2.4) | [forum](https://forums.warframe.com/topic/591843-hotfix-1824/) | no |
| 540 | 2016-01-13 | Update 18.3 | [Update 18#Update 18.3](https://wiki.warframe.com/w/Update_18#Update_18.3) | [forum](https://forums.warframe.com/topic/594267-update-183/) | yes |
| 541 | 2016-01-14 | Hotfix 18.3.1 | [Update 18#Hotfix 18.3.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.3.1) | [forum](https://forums.warframe.com/topic/594795-hotfix-1831-18311/) | yes |
| 542 | 2016-01-14 | Hotfix 18.3.1.1 | [Update 18#Hotfix 18.3.1.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.3.1.1) | [forum](https://forums.warframe.com/topic/594795-hotfix-1831-18311/) | no |
| 543 | 2016-01-22 | Update 18.4 | [Update 18#Update 18.4](https://wiki.warframe.com/w/Update_18#Update_18.4) | [forum](https://forums.warframe.com/topic/597888-update-1840/) | yes |
| 544 | 2016-01-25 | Hotfix 18.4.1 | [Update 18#Hotfix 18.4.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.1) | [forum](https://forums.warframe.com/topic/600011-hotfix-1841-operation-shadow-debt/) | yes |
| 545 | 2016-01-25 | Hotfix 18.4.2 | [Update 18#Hotfix 18.4.2](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.2) | [forum](https://forums.warframe.com/topic/600108-hotfix-1842/) | no |
| 546 | 2016-01-27 | Hotfix 18.4.3 | [Update 18#Hotfix 18.4.3](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.3) | [forum](https://forums.warframe.com/topic/601147-hotfix-1843/) | no |
| 547 | 2016-01-28 | Hotfix 18.4.4 | [Update 18#Hotfix 18.4.4](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.4) | [forum](https://forums.warframe.com/topic/601635-hotfix-1844-18441/) | no |
| 548 | 2016-01-28 | Hotfix 18.4.4.1 | [Update 18#Hotfix 18.4.4.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.4.1) | [forum](https://forums.warframe.com/topic/601635-hotfix-1844-18441/) | no |
| 549 | 2016-01-29 | Hotfix 18.4.5 | [Update 18#Hotfix 18.4.5](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.5) | [forum](https://forums.warframe.com/topic/602084-hotfix-1845/) | yes |
| 550 | 2016-02-01 | Hotfix 18.4.6 | [Update 18#Hotfix 18.4.6](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.6) | [forum](https://forums.warframe.com/topic/603669-hotfix-1846/) | no |
| 551 | 2016-02-04 | Hotfix 18.4.7 | [Update 18#Hotfix 18.4.7](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.7) | [forum](https://forums.warframe.com/topic/605204-hotfix-1847/) | yes |
| 552 | 2016-02-05 | Hotfix 18.4.8 | [Update 18#Hotfix 18.4.8](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.8) | [forum](https://forums.warframe.com/index.php?/topic/605807-hotfix-1848/) | yes |
| 553 | 2016-02-08 | Hotfix 18.4.9 | [Update 18#Hotfix 18.4.9](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.9) | [forum](https://forums.warframe.com/topic/607236-hotfix-1849/) | no |
| 554 | 2016-02-11 | Hotfix 18.4.10 | [Update 18#Hotfix 18.4.10](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.10) | [forum](https://forums.warframe.com/topic/608673-hotfix-18410-tactial-alert-divine-will/) | yes |
| 555 | 2016-02-12 | Hotfix 18.4.11 | [Update 18#Hotfix 18.4.11](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.11) | [forum](https://forums.warframe.com/topic/609136-hotfix-18411/) | no |
| 556 | 2016-02-16 | Hotfix 18.4.12 | [Update 18#Hotfix 18.4.12](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.12) | [forum](https://forums.warframe.com/topic/611132-hotfix-18412-saryn-prime/) | no |
| 557 | 2016-02-22 | Hotfix 18.4.13 | [Update 18#Hotfix 18.4.13](https://wiki.warframe.com/w/Update_18#Hotfix_18.4.13) | [forum](https://forums.warframe.com/topic/612235-hotfix-18413/) | yes |
| 558 | 2016-03-04 | Update 18.5 | [Update 18#Update 18.5](https://wiki.warframe.com/w/Update_18#Update_18.5) | [forum](https://forums.warframe.com/topic/618642-update-185-sands-of-inaros-%C2%A0/) | yes |
| 559 | 2016-03-04 | Hotfix 18.5.1 | [Update 18#Hotfix 18.5.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.5.1) | [forum](https://forums.warframe.com/topic/618959-hotfix-1851/) | no |
| 560 | 2016-03-05 | Hotfix 18.5.2 | [Update 18#Hotfix 18.5.2](https://wiki.warframe.com/w/Update_18#Hotfix_18.5.2) | [forum](https://forums.warframe.com/topic/619803-hotfix-1852/) | yes |
| 561 | 2016-03-06 | Hotfix 18.5.3 | [Update 18#Hotfix 18.5.3](https://wiki.warframe.com/w/Update_18#Hotfix_18.5.3) | [forum](https://forums.warframe.com/topic/620027-hotfix-1853/) | no |
| 562 | 2016-03-07 | Hotfix 18.5.4 | [Update 18#Hotfix 18.5.4](https://wiki.warframe.com/w/Update_18#Hotfix_18.5.4) | [forum](https://forums.warframe.com/topic/621181-hotfix-1854/) | yes |
| 563 | 2016-03-08 | Hotfix 18.5.5 | [Update 18#Hotfix 18.5.5](https://wiki.warframe.com/w/Update_18#Hotfix_18.5.5) | [forum](https://forums.warframe.com/topic/621794-hotfix-1855-18551/) | no |
| 564 | 2016-03-08 | Hotfix 18.5.5.1 | [Update 18#Hotfix 18.5.5.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.5.5.1) | [forum](https://forums.warframe.com/topic/621794-hotfix-1855-18551/) | no |
| 565 | 2016-03-10 | Hotfix 18.5.6 | [Update 18#Hotfix 18.5.6](https://wiki.warframe.com/w/Update_18#Hotfix_18.5.6) | [forum](https://forums.warframe.com/topic/622846-hotfix-1856/) | yes |
| 566 | 2016-03-16 | Update 18.6 | [Update 18#Update 18.6](https://wiki.warframe.com/w/Update_18#Update_18.6) | [forum](https://forums.warframe.com/topic/625930-update-186/) | no |
| 567 | 2016-03-16 | Hotfix 18.6.1 | [Update 18#Hotfix 18.6.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.6.1) | [forum](https://forums.warframe.com/topic/626005-hotfix-1861-18611/) | no |
| 568 | 2016-03-16 | Hotfix 18.6.1.1 | [Update 18#Hotfix 18.6.1.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.6.1.1) | [forum](https://forums.warframe.com/topic/626005-hotfix-1861-18611/) | no |
| 569 | 2016-03-22 | Hotfix 18.6.2 | [Update 18#Hotfix 18.6.2](https://wiki.warframe.com/w/Update_18#Hotfix_18.6.2) | [forum](https://forums.warframe.com/topic/628628-hotfix-1862/) | no |
| 570 | 2016-03-23 | Hotfix 18.6.3 | [Update 18#Hotfix 18.6.3](https://wiki.warframe.com/w/Update_18#Hotfix_18.6.3) | [forum](https://forums.warframe.com/topic/629210-hotfix-1863/) | yes |
| 571 | 2016-03-30 | Update 18.7 | [Update 18#Update 18.7](https://wiki.warframe.com/w/Update_18#Update_18.7) | [forum](https://forums.warframe.com/topic/632293-update-1870/) | yes |
| 572 | 2016-03-31 | Hotfix 18.7.1 | [Update 18#Hotfix 18.7.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.7.1) | [forum](https://forums.warframe.com/topic/632776-hotfix-1871/) | no |
| 573 | 2016-04-06 | Update 18.8 | [Update 18#Update 18.8](https://wiki.warframe.com/w/Update_18#Update_18.8) | [forum](https://forums.warframe.com/topic/635136-update-1880/) | yes |
| 574 | 2016-04-08 | Hotfix 18.8.1 | [Update 18#Hotfix 18.8.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.8.1) | [forum](https://forums.warframe.com/topic/635853-hotfix-1881/) | yes |
| 575 | 2016-04-13 | Hotfix 18.8.2 | [Update 18#Hotfix 18.8.2](https://wiki.warframe.com/w/Update_18#Hotfix_18.8.2) | [forum](https://forums.warframe.com/topic/637581-hotfix-1882/) | yes |
| 576 | 2016-04-20 | Update 18.9 | [Update 18#Update 18.9](https://wiki.warframe.com/w/Update_18#Update_18.9) | [forum](https://forums.warframe.com/topic/639851-update-1890/) | yes |
| 577 | 2016-04-29 | Update 18.10 | [Update 18#Update 18.10](https://wiki.warframe.com/w/Update_18#Update_18.10) | [forum](https://forums.warframe.com/topic/642897-update-18100-operation-rathuum/) | no |
| 578 | 2016-04-29 | Hotfix 18.10.1 | [Update 18#Hotfix 18.10.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.10.1) | [forum](https://forums.warframe.com/topic/643077-hotfix-18101-%C2%A0operation-rathuum/) | no |
| 579 | 2016-04-30 | Hotfix 18.10.2 | [Update 18#Hotfix 18.10.2](https://wiki.warframe.com/w/Update_18#Hotfix_18.10.2) | [forum](https://forums.warframe.com/topic/643527-hotfix-18102-18103-operation-rathuum/) | yes |
| 580 | 2016-04-30 | Hotfix 18.10.3 | [Update 18#Hotfix 18.10.3](https://wiki.warframe.com/w/Update_18#Hotfix_18.10.3) | [forum](https://forums.warframe.com/topic/643527-hotfix-18102-18103-operation-rathuum/) | no |
| 581 | 2016-05-02 | Hotfix 18.10.4 | [Update 18#Hotfix 18.10.4](https://wiki.warframe.com/w/Update_18#Hotfix_18.10.4) | [forum](https://forums.warframe.com/topic/644355-hotfix-18104-operation-rathuum/) | yes |
| 582 | 2016-05-04 | Hotfix 18.10.5 | [Update 18#Hotfix 18.10.5](https://wiki.warframe.com/w/Update_18#Hotfix_18.10.5) | [forum](https://forums.warframe.com/topic/645092-hotfix-18105/) | no |
| 583 | 2016-05-06 | Hotfix 18.10.6 | [Update 18#Hotfix 18.10.6](https://wiki.warframe.com/w/Update_18#Hotfix_18.10.6) | [forum](https://forums.warframe.com/topic/645736-hotfix-18106/) | no |
| 584 | 2016-05-11 | Update 18.11 | [Update 18#Update 18.11](https://wiki.warframe.com/w/Update_18#Update_18.11) | [forum](https://forums.warframe.com/topic/647209-update-18110-18111/) | yes |
| 585 | 2016-05-11 | Hotfix 18.11.1 | [Update 18#Hotfix 18.11.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.11.1) | [forum](https://forums.warframe.com/topic/647209-update-18110-18111/) | no |
| 586 | 2016-05-17 | Update 18.12 | [Update 18#Update 18.12](https://wiki.warframe.com/w/Update_18#Update_18.12) | [forum](https://forums.warframe.com/topic/649037-update-18120-vauban-prime-18121/) | yes |
| 587 | 2016-05-17 | Hotfix 18.12.1 | [Update 18#Hotfix 18.12.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.12.1) | [forum](https://forums.warframe.com/topic/649037-update-18120-vauban-prime-18121/) | no |
| 588 | 2016-05-20 | Hotfix 18.12.2 | [Update 18#Hotfix 18.12.2](https://wiki.warframe.com/w/Update_18#Hotfix_18.12.2) | [forum](https://forums.warframe.com/topic/650205-hotfix-18122/) | no |
| 589 | 2016-05-27 | Update 18.13 | [Update 18#Update 18.13](https://wiki.warframe.com/w/Update_18#Update_18.13) | [forum](https://forums.warframe.com/topic/652752-update-18130-tennogen-passives-reworks%C2%A0/) | yes |
| 590 | 2016-05-27 | Hotfix 18.13.1 | [Update 18#Hotfix 18.13.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.13.1) | [forum](https://forums.warframe.com/topic/652966-hotfix-18131/) | yes |
| 591 | 2016-05-27 | Hotfix 18.13.1.1 | [Update 18#Hotfix 18.13.1.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.13.1.1) | [forum](https://forums.warframe.com/topic/652966-hotfix-18131/) | no |
| 592 | 2016-06-01 | Hotfix 18.13.2 | [Update 18#Hotfix 18.13.2](https://wiki.warframe.com/w/Update_18#Hotfix_18.13.2) | [forum](https://forums.warframe.com/topic/655270-hotfix-18132/) | yes |
| 593 | 2016-06-02 | Hotfix 18.13.3 | [Update 18#Hotfix 18.13.3](https://wiki.warframe.com/w/Update_18#Hotfix_18.13.3) | [forum](https://forums.warframe.com/topic/655596-hotfix-18133/) | no |
| 594 | 2016-06-08 | Update 18.14 | [Update 18#Update 18.14](https://wiki.warframe.com/w/Update_18#Update_18.14) | [forum](https://forums.warframe.com/topic/657761-update-18140-181401-18141/) | yes |
| 595 | 2016-06-08 | Hotfix 18.14.0.1 | [Update 18#Hotfix 18.14.0.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.14.0.1) | [forum](https://forums.warframe.com/topic/657761-update-18140-181401-18141/) | no |
| 596 | 2016-06-08 | Hotfix 18.14.1 | [Update 18#Hotfix 18.14.1](https://wiki.warframe.com/w/Update_18#Hotfix_18.14.1) | [forum](https://forums.warframe.com/topic/657761-update-18140-181401-18141/) | no |
| 597 | 2016-06-09 | Hotfix 18.14.2 | [Update 18#Hotfix 18.14.2](https://wiki.warframe.com/w/Update_18#Hotfix_18.14.2) | [forum](https://forums.warframe.com/topic/658183-hotfix-18142/) | no |
| 598 | 2016-06-15 | Update: Lunaro | [Update 19#Update: Lunaro](https://wiki.warframe.com/w/Update_19#Update:_Lunaro) | [forum](https://forums.warframe.com/topic/660347-update-lunaro/) | yes |
| 599 | 2016-06-15 | Hotfix: Lunaro 1 | [Update 19#Hotfix: Lunaro 1](https://wiki.warframe.com/w/Update_19#Hotfix:_Lunaro_1) | [forum](https://forums.warframe.com/topic/660475-hotfix-lunaro-1/) | no |
| 600 | 2016-06-16 | Hotfix: Lunaro 2 | [Update 19#Hotfix: Lunaro 2](https://wiki.warframe.com/w/Update_19#Hotfix:_Lunaro_2) | [forum](https://forums.warframe.com/topic/660805-hotfix-lunaro-2/) | no |
| 601 | 2016-06-17 | Hotfix: Lunaro 3 | [Update 19#Hotfix: Lunaro 3](https://wiki.warframe.com/w/Update_19#Hotfix:_Lunaro_3) | [forum](https://forums.warframe.com/topic/661367-hotfix-lunaro-3/) | no |
| 602 | 2016-06-20 | Hotfix: Lunaro 4 | [Update 19#Hotfix: Lunaro 4](https://wiki.warframe.com/w/Update_19#Hotfix:_Lunaro_4) | [forum](https://forums.warframe.com/topic/662589-hotfix-lunaro-4/) | no |
| 603 | 2016-06-23 | Hotfix: Lunaro 5 | [Update 19#Hotfix: Lunaro 5](https://wiki.warframe.com/w/Update_19#Hotfix:_Lunaro_5) | [forum](https://forums.warframe.com/topic/663562-hotfix-lunaro-5/) | no |
| 604 | 2016-06-28 | Hotfix: Lunaro 6 | [Update 19#Hotfix: Lunaro 6](https://wiki.warframe.com/w/Update_19#Hotfix:_Lunaro_6) | [forum](https://forums.warframe.com/topic/665045-hotfix-lunaro-6/) | yes |
| 605 | 2016-06-29 | Hotfix: Lunaro 7 | [Update 19#Hotfix: Lunaro 7](https://wiki.warframe.com/w/Update_19#Hotfix:_Lunaro_7) | [forum](https://forums.warframe.com/topic/665427-hotfix-lunaro-7-71/) | no |
| 606 | 2016-06-30 | Hotfix: Lunaro 7.1 | [Update 19#Hotfix: Lunaro 7.1](https://wiki.warframe.com/w/Update_19#Hotfix:_Lunaro_7.1) | [forum](https://forums.warframe.com/topic/665427-hotfix-lunaro-7-71/) | no |
| 607 | 2016-07-08 | Update: Specters of the Rail 0.0 | [Update 19#Update: Specters of the Rail](https://wiki.warframe.com/w/Update_19#Update:_Specters_of_the_Rail) | [forum](https://forums.warframe.com/topic/668132-update-specters-of-the-rail/) | yes |
| 608 | 2016-07-08 | Hotfix: Specters of the Rail 0.1 | [Update 19#Hotfix: Specters of the Rail 1](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_1) | [forum](https://forums.warframe.com/topic/668573-hotfix-specters-of-the-rail-1/) | no |
| 609 | 2016-07-08 | Hotfix: Specters of the Rail 0.2 | [Update 19#Hotfix: Specters of the Rail 2](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_2) | [forum](https://forums.warframe.com/topic/668858-specters-of-the-rail-hotfix-2/) | no |
| 610 | 2016-07-10 | Hotfix: Specters of the Rail 0.3 | [Update 19#Hotfix: Specters of the Rail 3](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_3) | [forum](https://forums.warframe.com/topic/671326-specters-of-the-rail-hotfix-3/) | no |
| 611 | 2016-07-11 | Hotfix: Specters of the Rail 0.4 | [Update 19#Hotfix: Specters of the Rail 4](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_4) | [forum](https://forums.warframe.com/topic/671654-specters-of-the-rail-hotfix-4/) | no |
| 612 | 2016-07-12 | Hotfix: Specters of the Rail 0.5 | [Update 19#Hotfix: Specters of the Rail 5](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_5) | [forum](https://forums.warframe.com/topic/672399-specters-of-the-rail-hotfix-5/) | yes |
| 613 | 2016-07-12 | Hotfix: Specters of the Rail 0.6 | [Update 19#Hotfix: Specters of the Rail 6](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_6) | [forum](https://forums.warframe.com/topic/672459-specters-of-the-rail-hotfix-6/) | no |
| 614 | 2016-07-14 | Hotfix: Specters of the Rail 0.7 | [Update 19#Hotfix: Specters of the Rail 7](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_7) | [forum](https://forums.warframe.com/topic/673586-specters-of-the-rail-hotfix-7/) | yes |
| 615 | 2016-07-14 | Hotfix: Specters of the Rail 0.8 | [Update 19#Hotfix: Specters of the Rail 8](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_8) | [forum](https://forums.warframe.com/topic/673656-specters-of-the-rail-hotfix-8/) | no |
| 616 | 2016-07-14 | Hotfix: Specters of the Rail 0.9 | [Update 19#Hotfix: Specters of the Rail 9](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_9) | [forum](https://forums.warframe.com/topic/673733-specters-of-the-rail-hotfix-9/) | no |
| 617 | 2016-07-15 | Hotfix: Specters of the Rail 0.10 | [Update 19#Hotfix: Specters of the Rail 10](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_10) | [forum](https://forums.warframe.com/topic/674474-specters-of-the-rail-hotfix-10/) | no |
| 618 | 2016-07-19 | Hotfix: Specters of the Rail 0.11 | [Update 19#Hotfix: Specters of the Rail 11](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_11) | [forum](https://forums.warframe.com/topic/676666-specters-of-the-rail-hotfix-11/) | no |
| 619 | 2016-07-20 | Hotfix: Specters of the Rail 0.12 | [Update 19#Hotfix: Specters of the Rail 12](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_12) | [forum](https://forums.warframe.com/topic/677187-specters-of-the-rail-hotfix-12/) | no |
| 620 | 2016-07-26 | Hotfix: Specters of the Rail 0.13 | [Update 19#Hotfix: Specters of the Rail 13](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_13) | [forum](https://forums.warframe.com/topic/679601-specters-of-the-rail-hotfix-13/) | yes |
| 621 | 2016-07-28 | Update: Specters of the Rail 1 | [Update 19#Update: Specters of the Rail 1.0](https://wiki.warframe.com/w/Update_19#Update:_Specters_of_the_Rail_1.0) | [forum](https://forums.warframe.com/topic/680396-specters-of-the-rail-update-1/) | yes |
| 622 | 2016-07-29 | Hotfix: Specters of the Rail 1.1 | [Update 19#Hotfix: Specters of the Rail 1.1](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_1.1) | [forum](https://forums.warframe.com/topic/680905-specters-of-the-rail-u11/) | no |
| 623 | 2016-08-03 | Update: Specters of the Rail 2 | [Update 19#Update: Specters of the Rail 2.0](https://wiki.warframe.com/w/Update_19#Update:_Specters_of_the_Rail_2.0) | [forum](https://forums.warframe.com/topic/682884-specters-of-the-rail-update-2/) | yes |
| 624 | 2016-08-10 | Hotfix: Specters of the Rail 2.1 | [Update 19#Hotfix: Specters of the Rail 2.1](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_2.1) | [forum](https://forums.warframe.com/topic/685418-specters-of-the-rail-u21/) | yes |
| 625 | 2016-08-10 | Hotfix: Specters of the Rail 2.2 | [Update 19#Hotfix: Specters of the Rail 2.2](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_2.2) | [forum](https://forums.warframe.com/topic/685485-specters-of-the-rail-u22/) | yes |
| 626 | 2016-08-12 | Hotfix: Specters of the Rail 2.3 | [Update 19#Hotfix: Specters of the Rail 2.3](https://wiki.warframe.com/w/Update_19#Hotfix:_Specters_of_the_Rail_2.3) | [forum](https://forums.warframe.com/topic/686115-specters-of-the-rail-u23/) | no |
| 627 | 2016-08-16 | Update 21.5 | [Update 21#Update 21.5](https://wiki.warframe.com/w/Update_21#Update_21.5) | [forum](https://forums.warframe.com/topic/832153-chains-of-harrow-update-2150/) | yes |
| 628 | 2016-08-19 | Update: The Silver Grove | [Update 19#Update: The Silver Grove](https://wiki.warframe.com/w/Update_19#Update:_The_Silver_Grove) | [forum](https://forums.warframe.com/topic/688644-the-silver-grove/) | yes |
| 629 | 2016-08-19 | Hotfix: The Silver Grove 1 | [Update 19#Hotfix: The Silver Grove 1](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_1) | [forum](https://forums.warframe.com/topic/688833-the-silver-grove-hotfix-1/) | no |
| 630 | 2016-08-22 | Hotfix: The Silver Grove 2 | [Update 19#Hotfix: The Silver Grove 2](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_2) | [forum](https://forums.warframe.com/topic/690677-the-silver-grove-hotfix-2/) | yes |
| 631 | 2016-08-23 | Hotfix: The Silver Grove 3 | [Update 19#Hotfix: The Silver Grove 3](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_3) | [forum](https://forums.warframe.com/topic/691098-the-silver-grove-hotfix-3-nekros-prime%C2%A0/) | yes |
| 632 | 2016-08-25 | Hotfix: The Silver Grove 4 | [Update 19#Hotfix: The Silver Grove 4](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_4) | [forum](https://forums.warframe.com/topic/692289-the-silver-grove-hotfix-4/) | yes |
| 633 | 2016-08-26 | Hotfix: The Silver Grove 5 | [Update 19#Hotfix: The Silver Grove 5](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_5) | [forum](https://forums.warframe.com/topic/692680-the-silver-grove-hotfix-5/) | no |
| 634 | 2016-08-31 | Update: The Silver Grove 1.0 | [Update 19#Update: The Silver Grove 1.0](https://wiki.warframe.com/w/Update_19#Update:_The_Silver_Grove_1.0) | [forum](https://forums.warframe.com/topic/694786-the-silver-grove-update-1/) | yes |
| 635 | 2016-08-31 | Hotfix: The Silver Grove 1.1 | [Update 19#Hotfix: The Silver Grove 1.1](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_1.1) | [forum](https://forums.warframe.com/topic/694841-the-silver-grove-u11/) | no |
| 636 | 2016-09-02 | Hotfix: The Silver Grove 1.2 | [Update 19#Hotfix: The Silver Grove 1.2](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_1.2) | [forum](https://forums.warframe.com/topic/695536-the-silver-grove-u12-u13/) | no |
| 637 | 2016-09-02 | Hotfix: The Silver Grove 1.3 | [Update 19#Hotfix: The Silver Grove 1.3](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_1.3) | [forum](https://forums.warframe.com/topic/695536-the-silver-grove-u12-u13/) | no |
| 638 | 2016-09-09 | Hotfix: The Silver Grove 1.4 | [Update 19#Hotfix: The Silver Grove 1.4](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_1.4) | [forum](https://forums.warframe.com/topic/697770-the-silver-grove-u14/) | no |
| 639 | 2016-09-15 | Update: The Silver Grove 2.0 | [Update 19#Update: The Silver Grove 2.0](https://wiki.warframe.com/w/Update_19#Update:_The_Silver_Grove_2.0) | [forum](https://forums.warframe.com/topic/699623-the-silver-grove-u2/) | yes |
| 640 | 2016-09-16 | Hotfix: The Silver Grove 2.1 | [Update 19#Hotfix: The Silver Grove 2.1](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_2.1) | [forum](https://forums.warframe.com/topic/699953-the-silver-grove-u21-u22/) | no |
| 641 | 2016-09-16 | Hotfix: The Silver Grove 2.2 | [Update 19#Hotfix: The Silver Grove 2.2](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_2.2) | [forum](https://forums.warframe.com/topic/699953-the-silver-grove-u21-u22/) | no |
| 642 | 2016-09-21 | Update: The Silver Grove 3.0 | [Update 19#Update: The Silver Grove 3.0](https://wiki.warframe.com/w/Update_19#Update:_The_Silver_Grove_3.0) | [forum](https://forums.warframe.com/topic/701632-the-silver-grove-u3-ayatan/) | no |
| 643 | 2016-09-21 | Hotfix: The Silver Grove 3.1 | [Update 19#Hotfix: The Silver Grove 3.1](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_3.1) | [forum](https://forums.warframe.com/topic/701641-the-silver-grove-u31/) | no |
| 644 | 2016-09-22 | Hotfix: The Silver Grove 3.2 | [Update 19#Hotfix: The Silver Grove 3.2](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_3.2) | [forum](https://forums.warframe.com/topic/701993-the-silver-grove-u32/) | no |
| 645 | 2016-09-26 | Hotfix: The Silver Grove 3.3 | [Update 19#Hotfix: The Silver Grove 3.3](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_3.3) | [forum](https://forums.warframe.com/topic/703177-the-silver-grove-u33/) | no |
| 646 | 2016-09-29 | Update: The Silver Grove 4.0 | [Update 19#Update: The Silver Grove 4.0](https://wiki.warframe.com/w/Update_19#Update:_The_Silver_Grove_4.0) | [forum](https://forums.warframe.com/topic/703921-the-silver-grove-u441/) | no |
| 647 | 2016-09-29 | Hotfix: The Silver Grove 4.1 | [Update 19#Hotfix: The Silver Grove 4.1](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_4.1) | [forum](https://forums.warframe.com/topic/703921-the-silver-grove-u441/) | no |
| 648 | 2016-09-30 | Hotfix: The Silver Grove 4.2 | [Update 19#Hotfix: The Silver Grove 4.2](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Silver_Grove_4.2) | [forum](https://forums.warframe.com/topic/704257-the-silver-grove-u42/) | no |
| 649 | 2016-10-05 | Update: The Vacuum Within | [Update 19#Update: The Vacuum Within](https://wiki.warframe.com/w/Update_19#Update:_The_Vacuum_Within) | [forum](https://forums.warframe.com/topic/705566-the-vacuum-within%C2%A0/) | yes |
| 650 | 2016-10-05 | Hotfix: The Vacuum Within 1 | [Update 19#Hotfix: The Vacuum Within 1](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Vacuum_Within_1) | [forum](https://forums.warframe.com/topic/705626-the-vacuum-within-hotfix-1/) | no |
| 651 | 2016-10-06 | Hotfix: The Vacuum Within 2 | [Update 19#Hotfix: The Vacuum Within 2](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Vacuum_Within_2) | [forum](https://forums.warframe.com/topic/705955-the-vacuum-within-hotfix-2/) | yes |
| 652 | 2016-10-13 | Hotfix: The Vacuum Within 3 | [Update 19#Hotfix: The Vacuum Within 3](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Vacuum_Within_3) | [forum](https://forums.warframe.com/topic/708168-the-vacuum-within-hotfix-3/) | no |
| 653 | 2016-10-20 | Update: The Index Preview | [Update 19#Update: The Index Preview](https://wiki.warframe.com/w/Update_19#Update:_The_Index_Preview) | [forum](https://forums.warframe.com/topic/709665-the-index-preview/) | yes |
| 654 | 2016-10-20 | Hotfix: The Index Preview 1 | [Update 19#Hotfix: The Index Preview 1](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Index_Preview_1) | [forum](https://forums.warframe.com/topic/709730-the-index-preview-hotfix-1/) | no |
| 655 | 2016-10-21 | Hotfix: The Index Preview 2 | [Update 19#Hotfix: The Index Preview 2](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Index_Preview_2) | [forum](https://forums.warframe.com/topic/709888-the-index-preview-hotfix-2/) | no |
| 656 | 2016-10-21 | Hotfix: The Index Preview 3 | [Update 19#Hotfix: The Index Preview 3](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Index_Preview_3) | [forum](https://forums.warframe.com/topic/709998-the-index-preview-hotfix-3/) | yes |
| 657 | 2016-10-25 | Hotfix: The Index Preview 4 | [Update 19#Hotfix: The Index Preview 4](https://wiki.warframe.com/w/Update_19#Hotfix:_The_Index_Preview_4) | [forum](https://forums.warframe.com/topic/710966-the-index-preview-hotfix-4/) | yes |
| 658 | 2016-10-27 | Update: Recurring Nightmares | [Update 19#Update: Recurring Nightmares](https://wiki.warframe.com/w/Update_19#Update:_Recurring_Nightmares) | [forum](https://forums.warframe.com/topic/711418-recurring-nightmares/) | yes |
| 659 | 2016-10-27 | Hotfix: Recurring Nightmares 1 | [Update 19#Hotfix: Recurring Nightmares 1](https://wiki.warframe.com/w/Update_19#Hotfix:_Recurring_Nightmares_1) | [forum](https://forums.warframe.com/topic/711455-recurring-nightmares-hotfix-111/) | no |
| 660 | 2016-10-27 | Hotfix: Recurring Nightmares 1.1 | [Update 19#Hotfix: Recurring Nightmares 1.1](https://wiki.warframe.com/w/Update_19#Hotfix:_Recurring_Nightmares_1.1) | [forum](https://forums.warframe.com/topic/711455-recurring-nightmares-hotfix-111/) | no |
| 661 | 2016-10-28 | Hotfix: Recurring Nightmares 2 | [Update 19#Hotfix: Recurring Nightmares 2](https://wiki.warframe.com/w/Update_19#Hotfix:_Recurring_Nightmares_2) | [forum](https://forums.warframe.com/topic/711769-recurring-nightmares-hotfix-2/) | no |
| 662 | 2016-11-03 | Update: Recurring Dreams | [Update 19#Update: Recurring Dreams](https://wiki.warframe.com/w/Update_19#Update:_Recurring_Dreams) | [forum](https://forums.warframe.com/topic/713313-recurring-dreams-hotfix-1/) | no |
| 663 | 2016-11-03 | Hotfix: Recurring Dreams 1 | [Update 19#Hotfix: Recurring Dreams 1](https://wiki.warframe.com/w/Update_19#Hotfix:_Recurring_Dreams_1) | [forum](https://forums.warframe.com/topic/713313-recurring-dreams-hotfix-1/) | no |
| 664 | 2016-11-04 | Hotfix: Recurring Dreams 2 | [Update 19#Hotfix: Recurring Dreams 2](https://wiki.warframe.com/w/Update_19#Hotfix:_Recurring_Dreams_2) | [forum](https://forums.warframe.com/topic/713708-recurring-dreams-hotfix-2/) | no |
| 665 | 2016-11-07 | Hotfix: Recurring Dreams 3 | [Update 19#Hotfix: Recurring Dreams 3](https://wiki.warframe.com/w/Update_19#Hotfix:_Recurring_Dreams_3) | [forum](https://forums.warframe.com/topic/714548-recurring-dreams-hotfix-3/) | no |
| 666 | 2016-11-11 | Update 19.0 | [Update 19#Update 19.0](https://wiki.warframe.com/w/Update_19#Update_19.0) | [forum](https://forums.warframe.com/topic/715768-update-19-the-war-within/) | yes |
| 667 | 2016-11-11 | Hotfix 19.0.1 | [Update 19#Hotfix 19.0.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.0.1) | [forum](https://forums.warframe.com/topic/715913-the-war-within-hotfix-1901/) | no |
| 668 | 2016-11-12 | Hotfix 19.0.2 | [Update 19#Hotfix 19.0.2](https://wiki.warframe.com/w/Update_19#Hotfix_19.0.2) | [forum](https://forums.warframe.com/topic/717209-the-war-within-hotfix-1902/) | no |
| 669 | 2016-11-14 | Hotfix 19.0.3 | [Update 19#Hotfix 19.0.3](https://wiki.warframe.com/w/Update_19#Hotfix_19.0.3) | [forum](https://forums.warframe.com/topic/718965-hotfix-1903/) | yes |
| 670 | 2016-11-15 | Hotfix 19.0.4 | [Update 19#Hotfix 19.0.4](https://wiki.warframe.com/w/Update_19#Hotfix_19.0.4) | [forum](https://forums.warframe.com/topic/719739-hotfix-1904/) | yes |
| 671 | 2016-11-18 | Hotfix 19.0.5 | [Update 19#Hotfix 19.0.5](https://wiki.warframe.com/w/Update_19#Hotfix_19.0.5) | [forum](https://forums.warframe.com/topic/721283-hotfix-1905/) | yes |
| 672 | 2016-11-18 | Hotfix 19.0.6 | [Update 19#Hotfix 19.0.6](https://wiki.warframe.com/w/Update_19#Hotfix_19.0.6) | [forum](https://forums.warframe.com/topic/721503-hotfix-190619061/) | yes |
| 673 | 2016-11-18 | Hotfix 19.0.6.1 | [Update 19#Hotfix 19.0.6.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.0.6.1) | [forum](https://forums.warframe.com/topic/721503-hotfix-190619061/) | no |
| 674 | 2016-11-22 | Hotfix 19.0.7 | [Update 19#Hotfix 19.0.7](https://wiki.warframe.com/w/Update_19#Hotfix_19.0.7) | [forum](https://forums.warframe.com/topic/723544-the-war-within-1907-valkyr-prime/) | no |
| 675 | 2016-11-25 | Update 19.1 | [Update 19#Update 19.1](https://wiki.warframe.com/w/Update_19#Update_19.1) | [forum](https://forums.warframe.com/topic/725159-the-war-within-1910-ash-revisited/) | yes |
| 676 | 2016-11-25 | Hotfix 19.1.1 | [Update 19#Hotfix 19.1.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.1.1) | [forum](https://forums.warframe.com/topic/725272-the-war-within-hotfix-191119111/) | no |
| 677 | 2016-11-25 | Hotfix 19.1.1.1 | [Update 19#Hotfix 19.1.1.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.1.1.1) | [forum](https://forums.warframe.com/topic/725272-the-war-within-hotfix-191119111/) | no |
| 678 | 2016-12-01 | Update 19.2 | [Update 19#Update 19.2](https://wiki.warframe.com/w/Update_19#Update_19.2) | [forum](https://forums.warframe.com/topic/728401-the-war-within-update-1920/) | yes |
| 679 | 2016-12-03 | Hotfix 19.2.1 | [Update 19#Hotfix 19.2.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.2.1) | [forum](https://forums.warframe.com/topic/728978-the-war-within-hotfix-1921/) | no |
| 680 | 2016-12-06 | Update 19.3 | [Update 19#Update 19.3](https://wiki.warframe.com/w/Update_19#Update_19.3) | [forum](https://forums.warframe.com/topic/730685-the-war-within-update-1930/) | no |
| 681 | 2016-12-08 | Hotfix 19.3.1 | [Update 19#Hotfix 19.3.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.3.1) | [forum](https://forums.warframe.com/topic/731292-the-war-within-hotfix-1931/) | no |
| 682 | 2016-12-14 | Hotfix 19.3.2 | [Update 19#Hotfix 19.3.2](https://wiki.warframe.com/w/Update_19#Hotfix_19.3.2) | [forum](https://forums.warframe.com/topic/734004-the-war-within-hotfix-1932-19321/) | no |
| 683 | 2016-12-14 | Hotfix 19.3.2.1 | [Update 19#Hotfix 19.3.2.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.3.2.1) | [forum](https://forums.warframe.com/topic/734004-the-war-within-hotfix-1932-19321/) | no |
| 684 | 2016-12-16 | Update 19.4 | [Update 19#Update 19.4](https://wiki.warframe.com/w/Update_19#Update_19.4) | [forum](https://forums.warframe.com/topic/735406-the-war-within-update-194-1941/) | yes |
| 685 | 2016-12-16 | Hotfix 19.4.1 | [Update 19#Hotfix 19.4.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.4.1) | [forum](https://forums.warframe.com/topic/735406-the-war-within-update-194-1941/) | no |
| 686 | 2016-12-20 | Update 19.4.2 | [Update 19#Update 19.4.2](https://wiki.warframe.com/w/Update_19#Update_19.4.2) | [forum](https://forums.warframe.com/topic/737306-the-war-within-update-1942-19421/) | yes |
| 687 | 2016-12-20 | Hotfix 19.4.2.1 | [Update 19#Hotfix 19.4.2.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.4.2.1) | [forum](https://forums.warframe.com/topic/737306-the-war-within-update-1942-19421/) | no |
| 688 | 2016-12-22 | Update 19.5 | [Update 19#Update 19.5](https://wiki.warframe.com/w/Update_19#Update_19.5) | [forum](https://forums.warframe.com/topic/738152-the-glast-gambit-update-195/) | yes |
| 689 | 2016-12-22 | Hotfix 19.5.1 | [Update 19#Hotfix 19.5.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.5.1) | [forum](https://forums.warframe.com/topic/738388-the-glast-gambit-hotfix-1951-1952/) | no |
| 690 | 2016-12-23 | Hotfix 19.5.2 | [Update 19#Hotfix 19.5.2](https://wiki.warframe.com/w/Update_19#Hotfix_19.5.2) | [forum](https://forums.warframe.com/topic/738388-the-glast-gambit-hotfix-1951-1952/) | no |
| 691 | 2016-12-23 | Hotfix 19.5.3 | [Update 19#Hotfix 19.5.3](https://wiki.warframe.com/w/Update_19#Hotfix_19.5.3) | [forum](https://forums.warframe.com/topic/739021-the-glast-gambit-hotfix-1953/) | no |
| 692 | 2017-01-03 | Hotfix 19.5.4 | [Update 19#Hotfix 19.5.4](https://wiki.warframe.com/w/Update_19#Hotfix_19.5.4) | [forum](https://forums.warframe.com/topic/744765-the-glast-gambit-hotfix-1954/) | yes |
| 693 | 2017-01-03 | Hotfix 19.5.5 | [Update 19#Hotfix 19.5.5](https://wiki.warframe.com/w/Update_19#Hotfix_19.5.5) | [forum](https://forums.warframe.com/topic/744898-the-glast-gambit-hotfix-1955/) | yes |
| 694 | 2017-01-04 | Hotfix 19.5.6 | [Update 19#Hotfix 19.5.6](https://wiki.warframe.com/w/Update_19#Hotfix_19.5.6) | [forum](https://forums.warframe.com/topic/745386-the-glast-gambit-hotfix-195619561/) | no |
| 695 | 2017-01-05 | Hotfix 19.5.6.1 | [Update 19#Hotfix 19.5.6.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.5.6.1) | [forum](https://forums.warframe.com/topic/745386-the-glast-gambit-hotfix-195619561/) | no |
| 696 | 2017-01-06 | Hotfix 19.5.7 | [Update 19#Hotfix 19.5.7](https://wiki.warframe.com/w/Update_19#Hotfix_19.5.7) | [forum](https://forums.warframe.com/topic/746343-the-glast-gambit-hotfix-1957/) | no |
| 697 | 2017-01-06 | Hotfix 19.5.7.1 | [Update 19#Hotfix 19.5.7.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.5.7.1) | [forum](https://forums.warframe.com/topic/746343-the-glast-gambit-hotfix-1957/) | no |
| 698 | 2017-01-11 | Update 19.6 | [Update 19#Update 19.6](https://wiki.warframe.com/w/Update_19#Update_19.6) | [forum](https://forums.warframe.com/topic/748631-the-glast-gambit-update-1960-19601/) | no |
| 699 | 2017-01-11 | Hotfix 19.6.0.1 | [Update 19#Hotfix 19.6.0.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.6.0.1) | [forum](https://forums.warframe.com/topic/748631-the-glast-gambit-update-1960-19601/) | no |
| 700 | 2017-01-13 | Hotfix 19.6.1 | [Update 19#Hotfix 19.6.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.6.1) | [forum](https://forums.warframe.com/topic/749385-the-glast-gambit-hotfix-1961/) | no |
| 701 | 2017-01-13 | Hotfix 19.6.2 | [Update 19#Hotfix 19.6.2](https://wiki.warframe.com/w/Update_19#Hotfix_19.6.2) | [forum](https://forums.warframe.com/topic/749509-the-glast-gambit-hotfix-1962/) | no |
| 702 | 2017-01-17 | Hotfix 19.6.3 | [Update 19#Hotfix 19.6.3](https://wiki.warframe.com/w/Update_19#Hotfix_19.6.3) | [forum](https://forums.warframe.com/topic/751177-the-glast-gambit-hotfix-1963/) | no |
| 703 | 2017-01-18 | Update 19.7 | [Update 19#Update 19.7](https://wiki.warframe.com/w/Update_19#Update_19.7) | [forum](https://forums.warframe.com/topic/751635-the-glast-gambit-update-1970/) | no |
| 704 | 2017-01-19 | Hotfix 19.7.1 | [Update 19#Hotfix 19.7.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.7.1) | [forum](https://forums.warframe.com/topic/751967-the-glast-gambit-hotfix-1971/) | no |
| 705 | 2017-01-23 | Hotfix 19.7.2 | [Update 19#Hotfix 19.7.2](https://wiki.warframe.com/w/Update_19#Hotfix_19.7.2) | [forum](https://forums.warframe.com/topic/753669-the-glast-gambit-hotfix-1972/) | no |
| 706 | 2017-01-25 | Update 19.8 | [Update 19#Update 19.8](https://wiki.warframe.com/w/Update_19#Update_19.8) | [forum](https://forums.warframe.com/topic/754548-the-glast-gambit-update-1980/) | no |
| 707 | 2017-01-27 | Hotfix 19.8.1 | [Update 19#Hotfix 19.8.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.8.1) | [forum](https://forums.warframe.com/topic/755337-the-glast-gambit-hotfix-1981/) | yes |
| 708 | 2017-02-01 | Update 19.9 | [Update 19#Update 19.9](https://wiki.warframe.com/w/Update_19#Update_19.9) | [forum](https://forums.warframe.com/topic/757465-the-glast-gambit-update-1990/) | no |
| 709 | 2017-02-02 | Hotfix 19.9.1 | [Update 19#Hotfix 19.9.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.9.1) | [forum](https://forums.warframe.com/topic/757913-the-glast-gambit-hotfix-1991/) | no |
| 710 | 2017-02-07 | Hotfix 19.9.2 | [Update 19#Hotfix 19.9.2](https://wiki.warframe.com/w/Update_19#Hotfix_19.9.2) | [forum](https://forums.warframe.com/topic/759911-the-glast-gambit-hotfix-1992-phase-one-db-upgrades/) | no |
| 711 | 2017-02-07 | Hotfix 19.9.3 | [Update 19#Hotfix 19.9.3](https://wiki.warframe.com/w/Update_19#Hotfix_19.9.3) | [forum](https://forums.warframe.com/topic/760078-the-glast-gambit-hotfix-1993/) | no |
| 712 | 2017-02-09 | Update 19.10 | [Update 19#Update 19.10](https://wiki.warframe.com/w/Update_19#Update_19.10) | [forum](https://forums.warframe.com/topic/760813-the-glast-gambit-update-19100/) | yes |
| 713 | 2017-02-14 | Hotfix 19.10.1 | [Update 19#Hotfix 19.10.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.10.1) | [forum](https://forums.warframe.com/topic/762596-the-glast-gambit-hotfix-19101191011/) | yes |
| 714 | 2017-02-14 | Hotfix 19.10.1.1 | [Update 19#Hotfix 19.10.1.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.10.1.1) | [forum](https://forums.warframe.com/topic/762596-the-glast-gambit-hotfix-19101191011/) | no |
| 715 | 2017-02-15 | Update 19.11 | [Update 19#Update 19.11](https://wiki.warframe.com/w/Update_19#Update_19.11) | [forum](https://forums.warframe.com/topic/763107-the-glast-gambit-update-19110191101/) | no |
| 716 | 2017-02-15 | Hotfix 19.11.0.1 | [Update 19#Hotfix 19.11.0.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.11.0.1) | [forum](https://forums.warframe.com/topic/763107-the-glast-gambit-update-19110191101/) | no |
| 717 | 2017-02-16 | Hotfix 19.11.1 | [Update 19#Hotfix 19.11.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.11.1) | [forum](https://forums.warframe.com/topic/763619-the-glast-gambit-hotfix-19111/) | yes |
| 718 | 2017-02-17 | Hotfix 19.11.2 | [Update 19#Hotfix 19.11.2](https://wiki.warframe.com/w/Update_19#Hotfix_19.11.2) | [forum](https://forums.warframe.com/topic/763931-the-glast-gambit-hotfix-19112/) | no |
| 719 | 2017-02-17 | Hotfix 19.11.3 | [Update 19#Hotfix 19.11.3](https://wiki.warframe.com/w/Update_19#Hotfix_19.11.3) | [forum](https://forums.warframe.com/topic/763984-the-glast-gambit-hotfix-19113/) | no |
| 720 | 2017-02-22 | Hotfix 19.11.4 | [Update 19#Hotfix 19.11.4](https://wiki.warframe.com/w/Update_19#Hotfix_19.11.4) | [forum](https://forums.warframe.com/topic/765827-the-glast-gambit-hotfix-19114/) | yes |
| 721 | 2017-02-28 | Hotfix 19.11.5 | [Update 19#Hotfix 19.11.5](https://wiki.warframe.com/w/Update_19#Hotfix_19.11.5) | [forum](https://forums.warframe.com/topic/767736-banshee-prime-hotfix-19115-19116/) | yes |
| 722 | 2017-02-28 | Hotfix 19.11.6 | [Update 19#Hotfix 19.11.6](https://wiki.warframe.com/w/Update_19#Hotfix_19.11.6) | [forum](https://forums.warframe.com/topic/767736-banshee-prime-hotfix-19115-19116/) | no |
| 723 | 2017-03-02 | Update 19.12 | [Update 19#Update 19.12](https://wiki.warframe.com/w/Update_19#Update_19.12) | [forum](https://forums.warframe.com/topic/768600-the-pacifism-defect-update-19120/) | yes |
| 724 | 2017-03-03 | Hotfix 19.12.1 | [Update 19#Hotfix 19.12.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.12.1) | [forum](https://forums.warframe.com/topic/768981-the-pacifism-defect-hotfix-19121191211/) | no |
| 725 | 2017-03-03 | Hotfix 19.12.1.1 | [Update 19#Hotfix 19.12.1.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.12.1.1) | [forum](https://forums.warframe.com/topic/768981-the-pacifism-defect-hotfix-19121191211/) | no |
| 726 | 2017-03-06 | Hotfix 19.12.2 | [Update 19#Hotfix 19.12.2](https://wiki.warframe.com/w/Update_19#Hotfix_19.12.2) | [forum](https://forums.warframe.com/topic/770075-the-pacifism-defect-hotfix-19122/) | yes |
| 727 | 2017-03-09 | Update 19.13 | [Update 19#Update 19.13](https://wiki.warframe.com/w/Update_19#Update_19.13) | [forum](https://forums.warframe.com/topic/771036-update-19130/) | no |
| 728 | 2017-03-10 | Hotfix 19.13.1 | [Update 19#Hotfix 19.13.1](https://wiki.warframe.com/w/Update_19#Hotfix_19.13.1) | [forum](https://forums.warframe.com/topic/771478-hotfix-19131/) | yes |
| 729 | 2017-03-24 | Update 20.0 | [Update 20#Update 20.0](https://wiki.warframe.com/w/Update_20#Update_20.0) | [forum](https://forums.warframe.com/topic/776642-octavias-anthem-update-20/) | yes |
| 730 | 2017-03-24 | Hotfix 20.0.1 | [Update 20#Hotfix 20.0.1](https://wiki.warframe.com/w/Update_20#Hotfix_20.0.1) | [forum](https://forums.warframe.com/topic/776698-octavia%E2%80%99s-anthem-hotfix-2001/) | yes |
| 731 | 2017-03-24 | Hotfix 20.0.2 | [Update 20#Hotfix 20.0.2](https://wiki.warframe.com/w/Update_20#Hotfix_20.0.2) | [forum](https://forums.warframe.com/topic/776780-octavia%E2%80%99s-anthem-hotfix-2002/) | yes |
| 732 | 2017-03-26 | Hotfix 20.0.3 | [Update 20#Hotfix 20.0.3](https://wiki.warframe.com/w/Update_20#Hotfix_20.0.3) | [forum](https://forums.warframe.com/topic/778048-octavia%E2%80%99s-anthem-hotfix-2003/) | no |
| 733 | 2017-03-27 | Hotfix 20.0.4 | [Update 20#Hotfix 20.0.4](https://wiki.warframe.com/w/Update_20#Hotfix_20.0.4) | [forum](https://forums.warframe.com/topic/779000-octavias-anthem-hotfix-2004/) | yes |
| 734 | 2017-03-28 | Hotfix 20.0.5 | [Update 20#Hotfix 20.0.5](https://wiki.warframe.com/w/Update_20#Hotfix_20.0.5) | [forum](https://forums.warframe.com/topic/779477-octavias-anthem-hotfix-2005/) | yes |
| 735 | 2017-03-29 | Hotfix 20.0.6 | [Update 20#Hotfix 20.0.6](https://wiki.warframe.com/w/Update_20#Hotfix_20.0.6) | [forum](https://forums.warframe.com/topic/780209-octavias-anthem-hotfix-2006/) | yes |
| 736 | 2017-03-30 | Hotfix 20.0.7 | [Update 20#Hotfix 20.0.7](https://wiki.warframe.com/w/Update_20#Hotfix_20.0.7) | [forum](https://forums.warframe.com/topic/780658-octavias-anthem-hotfix-2007/) | no |
| 737 | 2017-03-30 | Hotfix 20.0.8 | [Update 20#Hotfix 20.0.8](https://wiki.warframe.com/w/Update_20#Hotfix_20.0.8) | [forum](https://forums.warframe.com/topic/780730-octavias-anthem-hotfix-2008/) | yes |
| 738 | 2017-04-03 | Hotfix 20.0.9 | [Update 20#Hotfix 20.0.9](https://wiki.warframe.com/w/Update_20#Hotfix_20.0.9) | [forum](https://forums.warframe.com/topic/782477-octavias-anthem-hotfix-2009/) | no |
| 739 | 2017-04-05 | Update 20.1 | [Update 20#Update 20.1](https://wiki.warframe.com/w/Update_20#Update_20.1) | [forum](https://forums.warframe.com/topic/783215-octavias-anthem-update-2010/) | yes |
| 740 | 2017-04-07 | Hotfix 20.1.1 | [Update 20#Hotfix 20.1.1](https://wiki.warframe.com/w/Update_20#Hotfix_20.1.1) | [forum](https://forums.warframe.com/topic/784058-octavia%E2%80%99s-anthem-hotfix-2011/) | yes |
| 741 | 2017-04-12 | Update 20.2 | [Update 20#Update 20.2](https://wiki.warframe.com/w/Update_20#Update_20.2) | [forum](https://forums.warframe.com/topic/785788-octavia%E2%80%99s-anthem-update-2020/) | yes |
| 742 | 2017-04-12 | Hotfix 20.2.1 | [Update 20#Hotfix 20.2.1](https://wiki.warframe.com/w/Update_20#Hotfix_20.2.1) | [forum](https://forums.warframe.com/topic/785900-octavia%E2%80%99s-anthem-hotfix-2021/) | no |
| 743 | 2017-04-13 | Hotfix 20.2.2 | [Update 20#Hotfix 20.2.2](https://wiki.warframe.com/w/Update_20#Hotfix_20.2.2) | [forum](https://forums.warframe.com/topic/786250-octavias-anthem-hotfix-2022/) | no |
| 744 | 2017-04-19 | Hotfix 20.2.3 | [Update 20#Hotfix 20.2.3](https://wiki.warframe.com/w/Update_20#Hotfix_20.2.3) | [forum](https://forums.warframe.com/topic/788574-octavia%E2%80%99s-anthem-hotfix-2023/) | yes |
| 745 | 2017-04-20 | Hotfix 20.2.4 | [Update 20#Hotfix 20.2.4](https://wiki.warframe.com/w/Update_20#Hotfix_20.2.4) | [forum](https://forums.warframe.com/topic/788921-octavia%E2%80%99s-anthem-hotfix-2024/) | yes |
| 746 | 2017-04-26 | Update 20.3 | [Update 20#Update 20.3](https://wiki.warframe.com/w/Update_20#Update_20.3) | [forum](https://forums.warframe.com/topic/790938-octavia%E2%80%99s-anthem-update-2030/) | yes |
| 747 | 2017-04-27 | Hotfix 20.3.1 | [Update 20#Hotfix 20.3.1](https://wiki.warframe.com/w/Update_20#Hotfix_20.3.1) | [forum](https://forums.warframe.com/topic/791287-octavia%E2%80%99s-anthem-hotfix-2031/) | yes |
| 748 | 2017-05-04 | Update 20.4 | [Update 20#Update 20.4](https://wiki.warframe.com/w/Update_20#Update_20.4) | [forum](https://forums.warframe.com/topic/793570-octavia%E2%80%99s-anthem-update-2040/) | yes |
| 749 | 2017-05-04 | Hotfix 20.4.1 | [Update 20#Hotfix 20.4.1](https://wiki.warframe.com/w/Update_20#Hotfix_20.4.1) | [forum](https://forums.warframe.com/topic/793629-octavia%E2%80%99s-anthem-hotfix-2041/) | no |
| 750 | 2017-05-05 | Hotfix 20.4.2 | [Update 20#Hotfix 20.4.2](https://wiki.warframe.com/w/Update_20#Hotfix_20.4.2) | [forum](https://forums.warframe.com/topic/793795-octavia%E2%80%99s-anthem-hotfix-2042/) | yes |
| 751 | 2017-05-05 | Hotfix 20.4.3 | [Update 20#Hotfix 20.4.3](https://wiki.warframe.com/w/Update_20#Hotfix_20.4.3) | [forum](https://forums.warframe.com/topic/794034-octavia%E2%80%99s-anthem-hotfix-204320431/) | yes |
| 752 | 2017-05-05 | Hotfix 20.4.3.1 | [Update 20#Hotfix 20.4.3.1](https://wiki.warframe.com/w/Update_20#Hotfix_20.4.3.1) | [forum](https://forums.warframe.com/topic/794034-octavia%E2%80%99s-anthem-hotfix-204320431/) | no |
| 753 | 2017-05-08 | Hotfix 20.4.4 | [Update 20#Hotfix 20.4.4](https://wiki.warframe.com/w/Update_20#Hotfix_20.4.4) | [forum](https://forums.warframe.com/topic/795023-octavia%E2%80%99s-anthem-hotfix-2044/) | no |
| 754 | 2017-05-09 | Hotfix 20.4.5 | [Update 20#Hotfix 20.4.5](https://wiki.warframe.com/w/Update_20#Hotfix_20.4.5) | [forum](https://forums.warframe.com/topic/795072-hotfix-2045/) | no |
| 755 | 2017-05-11 | Hotfix 20.4.6 | [Update 20#Hotfix 20.4.6](https://wiki.warframe.com/w/Update_20#Hotfix_20.4.6) | [forum](https://forums.warframe.com/topic/795965-octavia%E2%80%99s-anthem-hotfix-2046/) | no |
| 756 | 2017-05-17 | Update 20.5 | [Update 20#Update 20.5](https://wiki.warframe.com/w/Update_20#Update_20.5) | [forum](https://forums.warframe.com/topic/797978-octavia%E2%80%99s-anthem-update-2050/) | no |
| 757 | 2017-05-17 | Hotfix 20.5.1 | [Update 20#Hotfix 20.5.1](https://wiki.warframe.com/w/Update_20#Hotfix_20.5.1) | [forum](https://forums.warframe.com/topic/798025-octavia%E2%80%99s-anthem-hotfix-2051/) | no |
| 758 | 2017-05-18 | Hotfix 20.5.2 | [Update 20#Hotfix 20.5.2](https://wiki.warframe.com/w/Update_20#Hotfix_20.5.2) | [forum](https://forums.warframe.com/topic/798353-octavias-anthem-hotfix-2052/) | yes |
| 759 | 2017-05-24 | Update 20.6 | [Update 20#Update 20.6](https://wiki.warframe.com/w/Update_20#Update_20.6) | [forum](https://forums.warframe.com/topic/800141-octavia%E2%80%99s-anthem-update-2060-20601/) | yes |
| 760 | 2017-05-24 | Hotfix 20.6.0.1 | [Update 20#Hotfix 20.6.0.1](https://wiki.warframe.com/w/Update_20#Hotfix_20.6.0.1) | [forum](https://forums.warframe.com/topic/800141-octavia%E2%80%99s-anthem-update-2060-20601/) | no |
| 761 | 2017-05-25 | Hotfix 20.6.1 | [Update 20#Hotfix 20.6.1](https://wiki.warframe.com/w/Update_20#Hotfix_20.6.1) | [forum](https://forums.warframe.com/topic/800441-octavia%E2%80%99s-anthem-hotfix-2061/) | yes |
| 762 | 2017-05-30 | Hotfix 20.6.2 | [Update 20#Hotfix 20.6.2](https://wiki.warframe.com/w/Update_20#Hotfix_20.6.2) | [forum](https://forums.warframe.com/topic/801884-oberon-prime-hotfix-2062/) | yes |
| 763 | 2017-05-30 | Hotfix 20.6.3 | [Update 20#Hotfix 20.6.3](https://wiki.warframe.com/w/Update_20#Hotfix_20.6.3) | [forum](https://forums.warframe.com/topic/801968-oberon-prime-hotfix-2063/) | no |
| 764 | 2017-05-31 | Hotfix 20.6.4 | [Update 20#Hotfix 20.6.4](https://wiki.warframe.com/w/Update_20#Hotfix_20.6.4) | [forum](https://forums.warframe.com/topic/802321-oberon-prime-hotfix-2064/) | no |
| 765 | 2017-06-07 | Update 20.7 | [Update 20#Update 20.7](https://wiki.warframe.com/w/Update_20#Update_20.7) | [forum](https://forums.warframe.com/topic/804548-oberon-prime-update-2070/) | yes |
| 766 | 2017-06-14 | Hotfix 20.7.1 | [Update 20#Hotfix 20.7.1](https://wiki.warframe.com/w/Update_20#Hotfix_20.7.1) | [forum](https://forums.warframe.com/topic/806282-oberon-prime-hotfix-2071/) | yes |
| 767 | 2017-06-15 | Hotfix 20.7.2 | [Update 20#Hotfix 20.7.2](https://wiki.warframe.com/w/Update_20#Hotfix_20.7.2) | [forum](https://forums.warframe.com/topic/806503-oberon-prime-hotfix-2072/) | no |
| 768 | 2017-06-16 | Hotfix 20.7.3 | [Update 20#Hotfix 20.7.3](https://wiki.warframe.com/w/Update_20#Hotfix_20.7.3) | [forum](https://forums.warframe.com/topic/806797-oberon-prime-hotfix-2073/) | no |
| 769 | 2017-06-27 | Hotfix 20.7.4 | [Update 20#Hotfix 20.7.4](https://wiki.warframe.com/w/Update_20#Hotfix_20.7.4) | [forum](https://forums.warframe.com/topic/809453-oberon-prime-hotfix-2074-20741/) | no |
| 770 | 2017-06-27 | Hotfix 20.7.4.1 | [Update 20#Hotfix 20.7.4.1](https://wiki.warframe.com/w/Update_20#Hotfix_20.7.4.1) | [forum](https://forums.warframe.com/topic/809453-oberon-prime-hotfix-2074-20741/) | no |
| 771 | 2017-06-29 | Update 21.0 | [Update 21#Update 21.0](https://wiki.warframe.com/w/Update_21#Update_21.0) | [forum](https://forums.warframe.com/topic/809842-update-21-chains-of-harrow/) | yes |
| 772 | 2017-06-29 | Hotfix 21.0.1 | [Update 21#Hotfix 21.0.1](https://wiki.warframe.com/w/Update_21#Hotfix_21.0.1) | [forum](https://forums.warframe.com/topic/809985-chains-of-harrow-hotfix-2101/) | no |
| 773 | 2017-06-29 | Hotfix 21.0.2 | [Update 21#Hotfix 21.0.2](https://wiki.warframe.com/w/Update_21#Hotfix_21.0.2) | [forum](https://forums.warframe.com/topic/810482-chains-of-harrow-hotfix-2102/) | yes |
| 774 | 2017-06-30 | Hotfix 21.0.3 | [Update 21#Hotfix 21.0.3](https://wiki.warframe.com/w/Update_21#Hotfix_21.0.3) | [forum](https://forums.warframe.com/topic/811064-chains-of-harrow-hotfix-2103/) | yes |
| 775 | 2017-07-05 | Hotfix 21.0.4 | [Update 21#Hotfix 21.0.4](https://wiki.warframe.com/w/Update_21#Hotfix_21.0.4) | [forum](https://forums.warframe.com/topic/813247-chains-of-harrow-hotfix-2104/) | yes |
| 776 | 2017-07-06 | Hotfix 21.0.5 | [Update 21#Hotfix 21.0.5](https://wiki.warframe.com/w/Update_21#Hotfix_21.0.5) | [forum](https://forums.warframe.com/topic/813821-chains-of-harrow-hotfix-2105/) | yes |
| 777 | 2017-07-07 | Hotfix 21.0.6 | [Update 21#Hotfix 21.0.6](https://wiki.warframe.com/w/Update_21#Hotfix_21.0.6) | [forum](https://forums.warframe.com/topic/814223-chains-of-harrow-hotfix-2106/) | no |
| 778 | 2017-07-13 | Hotfix 21.0.7 | [Update 21#Hotfix 21.0.7](https://wiki.warframe.com/w/Update_21#Hotfix_21.0.7) | [forum](https://forums.warframe.com/topic/817066-chains-of-harrow-hotfix-2107/) | yes |
| 779 | 2017-07-13 | Hotfix 21.0.8 | [Update 21#Hotfix 21.0.8](https://wiki.warframe.com/w/Update_21#Hotfix_21.0.8) | [forum](https://forums.warframe.com/topic/817221-chains-of-harrow-hotfix-2108-21081/) | yes |
| 780 | 2017-07-13 | Hotfix 21.0.8.1 | [Update 21#Hotfix 21.0.8.1](https://wiki.warframe.com/w/Update_21#Hotfix_21.0.8.1) | [forum](https://forums.warframe.com/topic/817221-chains-of-harrow-hotfix-2108-21081/) | no |
| 781 | 2017-07-17 | Hotfix 21.0.9 | [Update 21#Hotfix 21.0.9](https://wiki.warframe.com/w/Update_21#Hotfix_21.0.9) | [forum](https://forums.warframe.com/topic/819116-chains-of-harrow-hotfix-2109/) | yes |
| 782 | 2017-07-19 | Update 21.1 | [Update 21#Update 21.1](https://wiki.warframe.com/w/Update_21#Update_21.1) | [forum](https://forums.warframe.com/topic/820014-chains-of-harrow-update-2110-21101/) | yes |
| 783 | 2017-07-19 | Hotfix 21.1.0.1 | [Update 21#Hotfix 21.1.0.1](https://wiki.warframe.com/w/Update_21#Hotfix_21.1.0.1) | [forum](https://forums.warframe.com/topic/820014-chains-of-harrow-update-2110-21101/) | no |
| 784 | 2017-07-20 | Hotfix 21.1.1 | [Update 21#Hotfix 21.1.1](https://wiki.warframe.com/w/Update_21#Hotfix_21.1.1) | [forum](https://forums.warframe.com/topic/820507-chains-of-harrow-hotfix-2111/) | yes |
| 785 | 2017-07-26 | Update 21.2 | [Update 21#Update 21.2](https://wiki.warframe.com/w/Update_21#Update_21.2) | [forum](https://forums.warframe.com/topic/823165-chains-of-harrow-update-2120-21201/) | yes |
| 786 | 2017-07-26 | Hotfix 21.2.0.1 | [Update 21#Hotfix 21.2.0.1](https://wiki.warframe.com/w/Update_21#Hotfix_21.2.0.1) | [forum](https://forums.warframe.com/topic/823165-chains-of-harrow-update-2120-21201/) | no |
| 787 | 2017-08-01 | Hotfix 21.2.1 | [Update 21#Hotfix 21.2.1](https://wiki.warframe.com/w/Update_21#Hotfix_21.2.1) | [forum](https://forums.warframe.com/topic/825578-chains-of-harrow-hotfix-2121/) | yes |
| 788 | 2017-08-02 | Update 21.3 | [Update 21#Update 21.3](https://wiki.warframe.com/w/Update_21#Update_21.3) | [forum](https://forums.warframe.com/topic/826127-chains-of-harrow-update-2130/) | yes |
| 789 | 2017-08-04 | Hotfix 21.3.1 | [Update 21#Hotfix 21.3.1](https://wiki.warframe.com/w/Update_21#Hotfix_21.3.1) | [forum](https://forums.warframe.com/topic/827047-chains-of-harrow-hotfix-2131/) | yes |
| 790 | 2017-08-04 | Hotfix 21.3.2 | [Update 21#Hotfix 21.3.2](https://wiki.warframe.com/w/Update_21#Hotfix_21.3.2) | [forum](https://forums.warframe.com/topic/827131-chains-of-harrow-hotfix-2132/) | yes |
| 791 | 2017-08-10 | Update 21.4 | [Update 21#Update 21.4](https://wiki.warframe.com/w/Update_21#Update_21.4) | [forum](https://forums.warframe.com/topic/829596-chains-of-harrow-update-2140/) | yes |
| 792 | 2017-08-10 | Hotfix 21.4.1 | [Update 21#Hotfix 21.4.1](https://wiki.warframe.com/w/Update_21#Hotfix_21.4.1) | [forum](https://forums.warframe.com/topic/829696-chains-of-harrow-hotfix-2141/) | no |
| 793 | 2017-08-11 | Hotfix 21.4.2 | [Update 21#Hotfix 21.4.2](https://wiki.warframe.com/w/Update_21#Hotfix_21.4.2) | [forum](https://forums.warframe.com/topic/830166-chains-of-harrow-hotfix-2142/) | yes |
| 794 | 2017-08-17 | Hotfix 21.5.1 | [Update 21#Hotfix 21.5.1](https://wiki.warframe.com/w/Update_21#Hotfix_21.5.1) | [forum](https://forums.warframe.com/topic/832597-chains-of-harrow-hotfix-2151/) | no |
| 795 | 2017-08-18 | Hotfix 21.5.2 | [Update 21#Hotfix 21.5.2](https://wiki.warframe.com/w/Update_21#Hotfix_21.5.2) | [forum](https://forums.warframe.com/topic/832984-chains-of-harrow-hotfix-2152/) | no |
| 796 | 2017-08-29 | Update 21.6 | [Update 21#Update 21.6](https://wiki.warframe.com/w/Update_21#Update_21.6) | [forum](https://forums.warframe.com/topic/836927-hydroid-prime-update-2160/) | yes |
| 797 | 2017-08-31 | Hotfix 21.6.1 | [Update 21#Hotfix 21.6.1](https://wiki.warframe.com/w/Update_21#Hotfix_21.6.1) | [forum](https://forums.warframe.com/topic/837704-hydroid-prime-update-2161/) | no |
| 798 | 2017-09-09 | Update 21.7 | [Update 21#Update 21.7](https://wiki.warframe.com/w/Update_21#Update_21.7) | [forum](https://forums.warframe.com/topic/840010-hydroid-prime-update-2170/) | yes |
| 799 | 2017-09-12 | Hotfix 21.7.1 | [Update 21#Hotfix 21.7.1](https://wiki.warframe.com/w/Update_21#Hotfix_21.7.1) | [forum](https://forums.warframe.com/topic/841802-hydroid-prime-hotfix-2171/) | yes |
| 800 | 2017-10-12 | Update 22.0 | [Update 22#Update 22.0](https://wiki.warframe.com/w/Update_22#Update_22.0) | [forum](https://forums.warframe.com/topic/854253-warframe-update-22-plains-of-eidolon/) | yes |
| 801 | 2017-10-13 | Hotfix 22.0.1 | [Update 22#Hotfix 22.0.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.0.1) | [forum](https://forums.warframe.com/topic/854601-plains-of-eidolon-hotfix-2201/) | no |
| 802 | 2017-10-13 | Hotfix 22.0.2 | [Update 22#Hotfix 22.0.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.0.2) | [forum](https://forums.warframe.com/topic/855756-plains-of-eidolon-hotfix-2202/) | yes |
| 803 | 2017-10-16 | Hotfix 22.0.3 | [Update 22#Hotfix 22.0.3](https://wiki.warframe.com/w/Update_22#Hotfix_22.0.3) | [forum](https://forums.warframe.com/topic/859709-plains-of-eidolon-hotfix-2203/) | yes |
| 804 | 2017-10-16 | Hotfix 22.0.4 | [Update 22#Hotfix 22.0.4](https://wiki.warframe.com/w/Update_22#Hotfix_22.0.4) | [forum](https://forums.warframe.com/topic/859840-plains-of-eidolon-hotfix-2204/) | no |
| 805 | 2017-10-17 | Hotfix 22.0.5 | [Update 22#Hotfix 22.0.5](https://wiki.warframe.com/w/Update_22#Hotfix_22.0.5) | [forum](https://forums.warframe.com/topic/860760-plains-of-eidolon-hotfix-2205/) | yes |
| 806 | 2017-10-18 | Hotfix 22.0.6 | [Update 22#Hotfix 22.0.6](https://wiki.warframe.com/w/Update_22#Hotfix_22.0.6) | [forum](https://forums.warframe.com/topic/861790-plains-of-eidolon-hotfix-2206-22061/) | yes |
| 807 | 2017-10-18 | Hotfix 22.0.6.1 | [Update 22#Hotfix 22.0.6.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.0.6.1) | [forum](https://forums.warframe.com/topic/861790-plains-of-eidolon-hotfix-2206-22061/) | no |
| 808 | 2017-10-19 | Hotfix 22.0.7 | [Update 22#Hotfix 22.0.7](https://wiki.warframe.com/w/Update_22#Hotfix_22.0.7) | [forum](https://forums.warframe.com/topic/862704-plains-of-eidolon-hotfix-2207/) | yes |
| 809 | 2017-10-20 | Hotfix 22.0.8 | [Update 22#Hotfix 22.0.8](https://wiki.warframe.com/w/Update_22#Hotfix_22.0.8) | [forum](https://forums.warframe.com/topic/863518-plains-of-eidolon-hotfix-2208/) | no |
| 810 | 2017-10-23 | Hotfix 22.0.9 | [Update 22#Hotfix 22.0.9](https://wiki.warframe.com/w/Update_22#Hotfix_22.0.9) | [forum](https://forums.warframe.com/topic/865725-plains-of-eidolon-hotfix-2209/) | yes |
| 811 | 2017-10-25 | Update 22.1 | [Update 22#Update 22.1](https://wiki.warframe.com/w/Update_22#Update_22.1) | [forum](https://forums.warframe.com/topic/867056-plains-of-eidolon-update-2210/) | yes |
| 812 | 2017-10-25 | Hotfix 22.1.0.1 | [Update 22#Hotfix 22.1.0.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.1.0.1) | [forum](https://forums.warframe.com/topic/867114-plains-of-eidolon-hotfix-22101/) | no |
| 813 | 2017-10-27 | Hotfix 22.1.1 | [Update 22#Hotfix 22.1.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.1.1) | [forum](https://forums.warframe.com/topic/868348-plains-of-eidolon-hotfix-2211/) | yes |
| 814 | 2017-10-30 | Hotfix 22.1.2 | [Update 22#Hotfix 22.1.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.1.2) | [forum](https://forums.warframe.com/topic/870250-plains-of-eidolon-hotfix-2212/) | no |
| 815 | 2017-11-01 | Update 22.2 | [Update 22#Update 22.2](https://wiki.warframe.com/w/Update_22#Update_22.2) | [forum](https://forums.warframe.com/topic/871334-plains-of-eidolon-update-2220/) | yes |
| 816 | 2017-11-01 | Hotfix 22.2.1 | [Update 22#Hotfix 22.2.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.2.1) | [forum](https://forums.warframe.com/topic/871440-plains-of-eidolon-hotfix-2221/) | no |
| 817 | 2017-11-02 | Hotfix 22.2.2 | [Update 22#Hotfix 22.2.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.2.2) | [forum](https://forums.warframe.com/topic/872095-plains-of-eidolon-hotfix-2222/) | no |
| 818 | 2017-11-02 | Hotfix 22.2.3 | [Update 22#Hotfix 22.2.3](https://wiki.warframe.com/w/Update_22#Hotfix_22.2.3) | [forum](https://forums.warframe.com/topic/872261-plains-of-eidolon-hotfix-2223/) | no |
| 819 | 2017-11-06 | Hotfix 22.2.4 | [Update 22#Hotfix 22.2.4](https://wiki.warframe.com/w/Update_22#Hotfix_22.2.4) | [forum](https://forums.warframe.com/topic/874821-plains-of-eidolon-hotfix-2224/) | no |
| 820 | 2017-11-11 | Hotfix 22.2.5 | [Update 22#Hotfix 22.2.5](https://wiki.warframe.com/w/Update_22#Hotfix_22.2.5) | [forum](https://forums.warframe.com/topic/877028-plains-of-eidolon-hotfix-2225/) | yes |
| 821 | 2017-11-11 | Hotfix 22.2.5.1 | [Update 22#Hotfix 22.2.5.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.2.5.1) | [forum](https://forums.warframe.com/topic/877121-plains-of-eidolon-hotfix-22251/) | no |
| 822 | 2017-11-15 | Update 22.3 | [Update 22#Update 22.3](https://wiki.warframe.com/w/Update_22#Update_22.3) | [forum](https://forums.warframe.com/topic/879496-plains-of-eidolon-update-2230/) | yes |
| 823 | 2017-11-15 | Hotfix 22.3.1 | [Update 22#Hotfix 22.3.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.3.1) | [forum](https://forums.warframe.com/topic/879562-plains-of-eidolon-hotfix-2231/) | no |
| 824 | 2017-11-15 | Hotfix 22.3.2 | [Update 22#Hotfix 22.3.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.3.2) | [forum](https://forums.warframe.com/topic/879723-plains-of-eidolon-hotfix-2232/) | no |
| 825 | 2017-11-16 | Hotfix 22.3.3 | [Update 22#Hotfix 22.3.3](https://wiki.warframe.com/w/Update_22#Hotfix_22.3.3) | [forum](https://forums.warframe.com/topic/880130-plains-of-eidolon-hotfix-2233/) | no |
| 826 | 2017-11-16 | Hotfix 22.3.4 | [Update 22#Hotfix 22.3.4](https://wiki.warframe.com/w/Update_22#Hotfix_22.3.4) | [forum](https://forums.warframe.com/topic/880465-plains-of-eidolon-hotfix-2234/) | no |
| 827 | 2017-11-20 | Hotfix 22.3.5 | [Update 22#Hotfix 22.3.5](https://wiki.warframe.com/w/Update_22#Hotfix_22.3.5) | [forum](https://forums.warframe.com/topic/882798-plains-of-eidolon-hotfix-2235/) | no |
| 828 | 2017-11-23 | Update 22.4 | [Update 22#Update 22.4](https://wiki.warframe.com/w/Update_22#Update_22.4) | [forum](https://forums.warframe.com/topic/884329-plains-of-eidolon-update-2240/) | yes |
| 829 | 2017-11-24 | Hotfix 22.4.1 | [Update 22#Hotfix 22.4.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.4.1) | [forum](https://forums.warframe.com/topic/884746-plains-of-eidolon-hotfix-2241/) | no |
| 830 | 2017-11-30 | Update 22.5 | [Update 22#Update 22.5](https://wiki.warframe.com/w/Update_22#Update_22.5) | [forum](https://forums.warframe.com/topic/887725-plains-of-eidolon-update-2250-22501/) | yes |
| 831 | 2017-11-30 | Hotfix 22.5.0.1 | [Update 22#Hotfix 22.5.0.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.5.0.1) | [forum](https://forums.warframe.com/topic/887725-plains-of-eidolon-update-2250-22501/) | no |
| 832 | 2017-11-30 | Hotfix 22.5.1 | [Update 22#Hotfix 22.5.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.5.1) | [forum](https://forums.warframe.com/topic/887879-plains-of-eidolon-hotfix-2251/) | yes |
| 833 | 2017-12-07 | Update 22.6 | [Update 22#Update 22.6](https://wiki.warframe.com/w/Update_22#Update_22.6) | [forum](https://forums.warframe.com/topic/891096-plains-of-eidolon-update-2260-hotfix-22601/) | yes |
| 834 | 2017-12-08 | Hotfix 22.6.0.1 | [Update 22#Hotfix 22.6.0.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.6.0.1) | [forum](https://forums.warframe.com/topic/891096-plains-of-eidolon-update-2260-hotfix-22601/) | no |
| 835 | 2017-12-08 | Hotfix 22.6.1 | [Update 22#Hotfix 22.6.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.6.1) | [forum](https://forums.warframe.com/topic/891922-plains-of-eidolon-hotfix-2261/) | yes |
| 836 | 2017-12-12 | Update 22.7 | [Update 22#Update 22.7](https://wiki.warframe.com/w/Update_22#Update_22.7) | [forum](https://forums.warframe.com/topic/893859-plains-of-eidolon-mirage-prime-2270/) | yes |
| 837 | 2017-12-21 | Update 22.8 | [Update 22#Update 22.8](https://wiki.warframe.com/w/Update_22#Update_22.8) | [forum](https://forums.warframe.com/topic/897989-plains-of-eidolon-update-2280-hotfix-22801/) | yes |
| 838 | 2017-12-21 | Hotfix 22.8.0.1 | [Update 22#Hotfix 22.8.0.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.8.0.1) | [forum](https://forums.warframe.com/topic/897989-plains-of-eidolon-update-2280-hotfix-22801/) | no |
| 839 | 2017-12-22 | Hotfix 22.8.1 | [Update 22#Hotfix 22.8.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.8.1) | [forum](https://forums.warframe.com/topic/898703-plains-of-eidolon-hotfix-2281/) | no |
| 840 | 2018-01-04 | Hotfix 22.8.2 | [Update 22#Hotfix 22.8.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.8.2) | [forum](https://forums.warframe.com/topic/904138-plains-of-eidolon-hotfix-2282/) | yes |
| 841 | 2018-01-09 | Hotfix 24.2.7 | [Update 24#Hotfix 24.2.7](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.7) | [forum](https://forums.warframe.com/topic/1052727-fortuna-hotfix-2427-24271/) | yes |
| 842 | 2018-01-11 | Hotfix 22.8.3 | [Update 22#Hotfix 22.8.3](https://wiki.warframe.com/w/Update_22#Hotfix_22.8.3) | [forum](https://forums.warframe.com/topic/906556-plains-of-eidolon-hotfix-2283/) | yes |
| 843 | 2018-01-11 | Hotfix 22.8.4 | [Update 22#Hotfix 22.8.4](https://wiki.warframe.com/w/Update_22#Hotfix_22.8.4) | [forum](https://forums.warframe.com/topic/906709-plains-of-eidolon-hotfix-2284/) | no |
| 844 | 2018-01-17 | Update 22.9 | [Update 22#Update 22.9](https://wiki.warframe.com/w/Update_22#Update_22.9) | [forum](https://forums.warframe.com/topic/908909-plains-of-eidolon-update-2290/) | yes |
| 845 | 2018-01-25 | Update 22.10 | [Update 22#Update 22.10](https://wiki.warframe.com/w/Update_22#Update_22.10) | [forum](https://forums.warframe.com/topic/911802-plains-of-eidolon-update-22100/) | yes |
| 846 | 2018-01-26 | Hotfix 22.10.1 | [Update 22#Hotfix 22.10.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.10.1) | [forum](https://forums.warframe.com/topic/911974-plains-of-eidolon-hotfix-22101/) | no |
| 847 | 2018-01-26 | Hotfix 22.10.2 | [Update 22#Hotfix 22.10.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.10.2) | [forum](https://forums.warframe.com/topic/912278-plains-of-eidolon-hotfix-22102/) | yes |
| 848 | 2018-01-29 | Hotfix 22.10.3 | [Update 22#Hotfix 22.10.3](https://wiki.warframe.com/w/Update_22#Hotfix_22.10.3) | [forum](https://forums.warframe.com/topic/913560-plains-of-eidolon-hotfix-22103/) | yes |
| 849 | 2018-01-31 | Update 22.11 | [Update 22#Update 22.11](https://wiki.warframe.com/w/Update_22#Update_22.11) | [forum](https://forums.warframe.com/topic/914315-plains-of-eidolon-update-22110/) | yes |
| 850 | 2018-02-06 | Hotfix 22.11.1 | [Update 22#Hotfix 22.11.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.11.1) | [forum](https://forums.warframe.com/topic/916858-plains-of-eidolon-hotfix-22111/) | no |
| 851 | 2018-02-07 | Hotfix 22.11.2 | [Update 22#Hotfix 22.11.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.11.2) | [forum](https://forums.warframe.com/topic/917423-plains-of-eidolon-hotfix-22112/) | no |
| 852 | 2018-02-09 | Update 22.12 | [Update 22#Update 22.12](https://wiki.warframe.com/w/Update_22#Update_22.12) | [forum](https://forums.warframe.com/topic/918482-shrine-of-the-eidolon-update-22120/) | yes |
| 853 | 2018-02-10 | Hotfix 22.12.1 | [Update 22#Hotfix 22.12.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.12.1) | [forum](https://forums.warframe.com/topic/918608-shrine-of-the-eidolon-hotfix-22121/) | yes |
| 854 | 2018-02-10 | Hotfix 22.12.2 | [Update 22#Hotfix 22.12.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.12.2) | [forum](https://forums.warframe.com/topic/918715-shrine-of-the-eidolon-hotfix-22122/) | no |
| 855 | 2018-02-12 | Hotfix 22.12.3 | [Update 22#Hotfix 22.12.3](https://wiki.warframe.com/w/Update_22#Hotfix_22.12.3) | [forum](https://forums.warframe.com/topic/920621-shrine-of-the-eidolon-hotfix-22123/) | yes |
| 856 | 2018-02-13 | Hotfix 22.12.4 | [Update 22#Hotfix 22.12.4](https://wiki.warframe.com/w/Update_22#Hotfix_22.12.4) | [forum](https://forums.warframe.com/topic/921186-shrine-of-the-eidolon-hotfix-22124/) | yes |
| 857 | 2018-02-13 | Hotfix 22.12.5 | [Update 22#Hotfix 22.12.5](https://wiki.warframe.com/w/Update_22#Hotfix_22.12.5) | [forum](https://forums.warframe.com/topic/921306-shrine-of-the-eidolon-hotfix-22125/) | no |
| 858 | 2018-02-15 | Update 22.13 | [Update 22#Update 22.13](https://wiki.warframe.com/w/Update_22#Update_22.13) | [forum](https://forums.warframe.com/topic/922109-shrine-of-the-eidolon-update-22130/) | yes |
| 859 | 2018-02-15 | Hotfix 22.13.1 | [Update 22#Hotfix 22.13.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.13.1) | [forum](https://forums.warframe.com/topic/922278-shrine-of-the-eidolon-hotfix-22131/) | yes |
| 860 | 2018-02-16 | Hotfix 22.13.2 | [Update 22#Hotfix 22.13.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.13.2) | [forum](https://forums.warframe.com/topic/922693-shrine-of-the-eidolon-hotfix-22132/) | yes |
| 861 | 2018-02-21 | Hotfix 22.13.3 | [Update 22#Hotfix 22.13.3](https://wiki.warframe.com/w/Update_22#Hotfix_22.13.3) | [forum](https://forums.warframe.com/topic/924885-shrine-of-the-eidolon-hotfix-22133/) | yes |
| 862 | 2018-02-22 | Hotfix 22.13.4 | [Update 22#Hotfix 22.13.4](https://wiki.warframe.com/w/Update_22#Hotfix_22.13.4) | [forum](https://forums.warframe.com/topic/925435-shrine-of-the-eidolon-hotfix-22134/) | yes |
| 863 | 2018-03-01 | Update 22.14 | [Update 22#Update 22.14](https://wiki.warframe.com/w/Update_22#Update_22.14) | [forum](https://forums.warframe.com/topic/928296-shrine-of-the-eidolon-update-22140/) | yes |
| 864 | 2018-03-01 | Hotfix 22.14.1 | [Update 22#Hotfix 22.14.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.14.1) | [forum](https://forums.warframe.com/topic/928419-shrine-of-the-eidolon-hotfix-22141/) | no |
| 865 | 2018-03-02 | Hotfix 22.14.2 | [Update 22#Hotfix 22.14.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.14.2) | [forum](https://forums.warframe.com/topic/928851-shrine-of-the-eidolon-hotfix-22142/) | yes |
| 866 | 2018-03-07 | Update 22.15 | [Update 22#Update 22.15](https://wiki.warframe.com/w/Update_22#Update_22.15) | [forum](https://forums.warframe.com/topic/930667-shrine-of-the-eidolon-update-22150/) | yes |
| 867 | 2018-03-08 | Hotfix 22.15.1 | [Update 22#Hotfix 22.15.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.15.1) | [forum](https://forums.warframe.com/topic/931023-shrine-of-the-eidolon-hotfix-22151/) | yes |
| 868 | 2018-03-15 | Update 22.16 | [Update 22#Update 22.16](https://wiki.warframe.com/w/Update_22#Update_22.16) | [forum](https://forums.warframe.com/topic/933296-shrine-of-the-eidolon-update-22160/) | yes |
| 869 | 2018-03-16 | Hotfix 22.16.1 | [Update 22#Hotfix 22.16.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.16.1) | [forum](https://forums.warframe.com/topic/933453-shrine-of-the-eidolon-hotfix-22161/) | yes |
| 870 | 2018-03-16 | Hotfix 22.16.2 | [Update 22#Hotfix 22.16.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.16.2) | [forum](https://forums.warframe.com/topic/933920-shrine-of-the-eidolon-hotfix-22162/) | no |
| 871 | 2018-03-16 | Hotfix 22.16.3 | [Update 22#Hotfix 22.16.3](https://wiki.warframe.com/w/Update_22#Hotfix_22.16.3) | [forum](https://forums.warframe.com/topic/934023-shrine-of-the-eidolon-hotfix-22163/) | no |
| 872 | 2018-03-20 | Hotfix 22.16.4 | [Update 22#Hotfix 22.16.4](https://wiki.warframe.com/w/Update_22#Hotfix_22.16.4) | [forum](https://forums.warframe.com/topic/935648-shrine-of-the-eidolon-zephyr-prime-22164/) | yes |
| 873 | 2018-03-21 | Hotfix 22.16.5 | [Update 22#Hotfix 22.16.5](https://wiki.warframe.com/w/Update_22#Hotfix_22.16.5) | [forum](https://forums.warframe.com/topic/936239-shrine-of-the-eidolon-hotfix-22165-221651/) | no |
| 874 | 2018-03-21 | Hotfix 22.16.5.1 | [Update 22#Hotfix 22.16.5.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.16.5.1) | [forum](https://forums.warframe.com/topic/936239-shrine-of-the-eidolon-hotfix-22165-221651/) | no |
| 875 | 2018-03-28 | Update 22.17 | [Update 22#Update 22.17](https://wiki.warframe.com/w/Update_22#Update_22.17) | [forum](https://forums.warframe.com/topic/939097-shrine-of-the-eidolon-update-22170-221701/) | yes |
| 876 | 2018-03-28 | Hotfix 22.17.0.1 | [Update 22#Hotfix 22.17.0.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.17.0.1) | [forum](https://forums.warframe.com/topic/939097-shrine-of-the-eidolon-update-22170-221701/) | no |
| 877 | 2018-04-05 | Hotfix 22.17.1 | [Update 22#Hotfix 22.17.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.17.1) | [forum](https://forums.warframe.com/topic/942090-shrine-of-the-eidolon-hotfix-22171-221711/) | no |
| 878 | 2018-04-05 | Hotfix 22.17.1.1 | [Update 22#Hotfix 22.17.1.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.17.1.1) | [forum](https://forums.warframe.com/topic/942090-shrine-of-the-eidolon-hotfix-22171-221711/) | no |
| 879 | 2018-04-10 | Hotfix 22.17.2 | [Update 22#Hotfix 22.17.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.17.2) | [forum](https://forums.warframe.com/topic/943833-shrine-of-the-eidolon-hotfix-22172/) | no |
| 880 | 2018-04-11 | Hotfix 22.17.3 | [Update 22#Hotfix 22.17.3](https://wiki.warframe.com/w/Update_22#Hotfix_22.17.3) | [forum](https://forums.warframe.com/topic/944270-shrine-of-the-eidolon-update-22173/) | yes |
| 881 | 2018-04-13 | Hotfix 22.17.4 | [Update 22#Hotfix 22.17.4](https://wiki.warframe.com/w/Update_22#Hotfix_22.17.4) | [forum](https://forums.warframe.com/topic/944966-shrine-of-the-eidolon-hotfix-22174/) | yes |
| 882 | 2018-04-20 | Update 22.18 | [Update 22#Update 22.18](https://wiki.warframe.com/w/Update_22#Update_22.18) | [forum](https://forums.warframe.com/topic/947321-beasts-of-the-sanctuary-update-22180/) | yes |
| 883 | 2018-04-20 | Hotfix 22.18.1 | [Update 22#Hotfix 22.18.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.18.1) | [forum](https://forums.warframe.com/topic/947482-beasts-of-the-sanctuary-hotfix-22181/) | no |
| 884 | 2018-04-20 | Hotfix 22.18.2 | [Update 22#Hotfix 22.18.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.18.2) | [forum](https://forums.warframe.com/topic/947643-beasts-of-the-sanctuary-hotfix-22182/) | no |
| 885 | 2018-04-21 | Hotfix 22.18.3 | [Update 22#Hotfix 22.18.3](https://wiki.warframe.com/w/Update_22#Hotfix_22.18.3) | [forum](https://forums.warframe.com/topic/947977-beasts-of-the-sanctuary-hotfix-22183/) | no |
| 886 | 2018-04-23 | Hotfix 22.18.4 | [Update 22#Hotfix 22.18.4](https://wiki.warframe.com/w/Update_22#Hotfix_22.18.4) | [forum](https://forums.warframe.com/topic/949165-beasts-of-the-sanctuary-hotfix-22184/) | no |
| 887 | 2018-04-24 | Hotfix 22.18.5 | [Update 22#Hotfix 22.18.5](https://wiki.warframe.com/w/Update_22#Hotfix_22.18.5) | [forum](https://forums.warframe.com/topic/949543-beasts-of-the-sanctuary-hotfix-22185/) | no |
| 888 | 2018-04-24 | Hotfix 22.18.6 | [Update 22#Hotfix 22.18.6](https://wiki.warframe.com/w/Update_22#Hotfix_22.18.6) | [forum](https://forums.warframe.com/topic/949603-beasts-of-the-sanctuary-hotfix-22186/) | no |
| 889 | 2018-04-25 | Hotfix 22.18.7 | [Update 22#Hotfix 22.18.7](https://wiki.warframe.com/w/Update_22#Hotfix_22.18.7) | [forum](https://forums.warframe.com/topic/950089-beasts-of-the-sanctuary-hotfix-22187/) | yes |
| 890 | 2018-04-28 | Hotfix 22.18.8 | [Update 22#Hotfix 22.18.8](https://wiki.warframe.com/w/Update_22#Hotfix_22.18.8) | [forum](https://forums.warframe.com/topic/950912-beasts-of-the-sanctuary-hotfix-22188/) | yes |
| 891 | 2018-05-02 | Update 22.19 | [Update 22#Update 22.19](https://wiki.warframe.com/w/Update_22#Update_22.19) | [forum](https://forums.warframe.com/topic/952702-beasts-of-the-sanctuary-update-22190/) | yes |
| 892 | 2018-05-03 | Hotfix 22.19.1 | [Update 22#Hotfix 22.19.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.19.1) | [forum](https://forums.warframe.com/topic/953077-beasts-of-the-sanctuary-hotfix-22191/) | no |
| 893 | 2018-05-17 | Update 22.20 | [Update 22#Update 22.20](https://wiki.warframe.com/w/Update_22#Update_22.20) | [forum](https://forums.warframe.com/topic/957066-beasts-of-the-sanctuary-update-22200/) | yes |
| 894 | 2018-05-17 | Hotfix 22.20.1 | [Update 22#Hotfix 22.20.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.20.1) | [forum](https://forums.warframe.com/topic/957126-beasts-of-the-sanctuary-hotfix-22201/) | no |
| 895 | 2018-05-17 | Hotfix 22.20.2 | [Update 22#Hotfix 22.20.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.20.2) | [forum](https://forums.warframe.com/topic/957339-beasts-of-the-sanctuary-hotfix-22202/) | no |
| 896 | 2018-05-18 | Hotfix 22.20.3 | [Update 22#Hotfix 22.20.3](https://wiki.warframe.com/w/Update_22#Hotfix_22.20.3) | [forum](https://forums.warframe.com/topic/957844-beasts-of-the-sanctuary-hotfix-22203/) | no |
| 897 | 2018-05-22 | Hotfix 22.20.4 | [Update 22#Hotfix 22.20.4](https://wiki.warframe.com/w/Update_22#Hotfix_22.20.4) | [forum](https://forums.warframe.com/topic/959378-beasts-of-the-sanctuary-hotfix-22204/) | no |
| 898 | 2018-05-24 | Hotfix 22.20.5 | [Update 22#Hotfix 22.20.5](https://wiki.warframe.com/w/Update_22#Hotfix_22.20.5) | [forum](https://forums.warframe.com/topic/960082-beasts-of-the-sanctuary-hotfix-22205/) | yes |
| 899 | 2018-05-24 | Hotfix 22.20.6 | [Update 22#Hotfix 22.20.6](https://wiki.warframe.com/w/Update_22#Hotfix_22.20.6) | [forum](https://forums.warframe.com/topic/960140-beasts-of-the-sanctuary-hotfix-22206/) | no |
| 900 | 2018-05-30 | Hotfix 22.20.7 | [Update 22#Hotfix 22.20.7](https://wiki.warframe.com/w/Update_22#Hotfix_22.20.7) | [forum](https://forums.warframe.com/topic/961879-beasts-of-the-sanctuary-hotfix-22207/) | yes |
| 901 | 2018-06-05 | Hotfix 22.20.8 | [Update 22#Hotfix 22.20.8](https://wiki.warframe.com/w/Update_22#Hotfix_22.20.8) | [forum](https://forums.warframe.com/topic/963818-beasts-of-the-sanctuary-hotfix-22208-222081/) | yes |
| 902 | 2018-06-05 | Hotfix 22.20.8.1 | [Update 22#Hotfix 22.20.8.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.20.8.1) | [forum](https://forums.warframe.com/topic/963818-beasts-of-the-sanctuary-hotfix-22208-222081/) | no |
| 903 | 2018-06-07 | Hotfix 22.20.9 | [Update 22#Hotfix 22.20.9](https://wiki.warframe.com/w/Update_22#Hotfix_22.20.9) | [forum](https://forums.warframe.com/topic/964770-beasts-of-the-sanctuary-hotfix-22209-222091-222092/) | yes |
| 904 | 2018-06-07 | Hotfix 22.20.9.1 | [Update 22#Hotfix 22.20.9.1](https://wiki.warframe.com/w/Update_22#Hotfix_22.20.9.1) | [forum](https://forums.warframe.com/topic/964770-beasts-of-the-sanctuary-hotfix-22209-222091-222092/) | no |
| 905 | 2018-06-07 | Hotfix 22.20.9.2 | [Update 22#Hotfix 22.20.9.2](https://wiki.warframe.com/w/Update_22#Hotfix_22.20.9.2) | [forum](https://forums.warframe.com/topic/964770-beasts-of-the-sanctuary-hotfix-22209-222091-222092/) | no |
| 906 | 2018-06-15 | Update 23.0 | [Update 23#Update 23.0](https://wiki.warframe.com/w/Update_23#Update_23.0) | [forum](https://forums.warframe.com/topic/967249-the-sacrifice-update-23/) | yes |
| 907 | 2018-06-15 | Hotfix 23.0.1 | [Update 23#Hotfix 23.0.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.0.1) | [forum](https://forums.warframe.com/topic/967531-the-sacrifice-hotfix-2301/) | no |
| 908 | 2018-06-15 | Hotfix 23.0.2 | [Update 23#Hotfix 23.0.2](https://wiki.warframe.com/w/Update_23#Hotfix_23.0.2) | [forum](https://forums.warframe.com/topic/968321-the-sacrifice-hotfix-2302-23021/) | yes |
| 909 | 2018-06-15 | Hotfix 23.0.2.1 | [Update 23#Hotfix 23.0.2.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.0.2.1) | [forum](https://forums.warframe.com/topic/968321-the-sacrifice-hotfix-2302-23021/) | no |
| 910 | 2018-06-19 | Hotfix 23.0.3 | [Update 23#Hotfix 23.0.3](https://wiki.warframe.com/w/Update_23#Hotfix_23.0.3) | [forum](https://forums.warframe.com/topic/971211-the-sacrifice-hotfix-2303-limbo-prime/) | yes |
| 911 | 2018-06-20 | Hotfix 23.0.4 | [Update 23#Hotfix 23.0.4](https://wiki.warframe.com/w/Update_23#Hotfix_23.0.4) | [forum](https://forums.warframe.com/topic/971991-the-sacrifice-hotfix-2304/) | yes |
| 912 | 2018-06-22 | Hotfix 23.0.5 | [Update 23#Hotfix 23.0.5](https://wiki.warframe.com/w/Update_23#Hotfix_23.0.5) | [forum](https://forums.warframe.com/topic/972941-the-sacrifice-hotfix-2305/) | no |
| 913 | 2018-06-27 | Hotfix 23.0.6 | [Update 23#Hotfix 23.0.6](https://wiki.warframe.com/w/Update_23#Hotfix_23.0.6) | [forum](https://forums.warframe.com/topic/975040-the-sacrifice-hotfix-2306/) | yes |
| 914 | 2018-06-28 | Hotfix 23.0.7 | [Update 23#Hotfix 23.0.7](https://wiki.warframe.com/w/Update_23#Hotfix_23.0.7) | [forum](https://forums.warframe.com/topic/975538-the-sacrifice-hotfix-2307/) | yes |
| 915 | 2018-07-09 | Hotfix 23.0.8 | [Update 23#Hotfix 23.0.8](https://wiki.warframe.com/w/Update_23#Hotfix_23.0.8) | [forum](https://forums.warframe.com/topic/980491-the-sacrifice-hotfix-2308/) | no |
| 916 | 2018-07-18 | Update 23.1 | [Update 23#Update 23.1](https://wiki.warframe.com/w/Update_23#Update_23.1) | [forum](https://forums.warframe.com/topic/984990-the-sacrifice-update-2310-tennogen-round-13/) | no |
| 917 | 2018-07-19 | Hotfix 23.1.1 | [Update 23#Hotfix 23.1.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.1.1) | [forum](https://forums.warframe.com/topic/985581-the-sacrifice-hotfix-2311/) | no |
| 918 | 2018-07-24 | Hotfix 23.1.2 | [Update 23#Hotfix 23.1.2](https://wiki.warframe.com/w/Update_23#Hotfix_23.1.2) | [forum](https://forums.warframe.com/topic/987805-the-sacrifice-prime-vault-hotfix-2312/) | yes |
| 919 | 2018-07-26 | Hotfix 23.1.3 | [Update 23#Hotfix 23.1.3](https://wiki.warframe.com/w/Update_23#Hotfix_23.1.3) | [forum](https://forums.warframe.com/topic/988847-the-sacrifice-hotfix-2313/) | no |
| 920 | 2018-08-02 | Update 23.2 | [Update 23#Hotfix 23.2](https://wiki.warframe.com/w/Update_23#Hotfix_23.2) | [forum](https://forums.warframe.com/topic/991847-the-sacrifice-update-2320/) | yes |
| 921 | 2018-08-03 | Hotfix 23.2.1 | [Update 23#Hotfix 23.2.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.2.1) | [forum](https://forums.warframe.com/topic/992319-the-sacrifice-hotfix-2321/) | no |
| 922 | 2018-08-09 | Update 23.3 | [Update 23#Update 23.3](https://wiki.warframe.com/w/Update_23#Update_23.3) | [forum](https://forums.warframe.com/topic/995084-the-sacrifice-update-2330-23301/) | yes |
| 923 | 2018-08-09 | Hotfix 23.3.0.1 | [Update 23#Hotfix 23.3.0.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.3.0.1) | [forum](https://forums.warframe.com/topic/995084-the-sacrifice-update-2330-23301/) | no |
| 924 | 2018-08-09 | Hotfix 23.3.1 | [Update 23#Hotfix 23.3.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.3.1) | [forum](https://forums.warframe.com/topic/995277-the-sacrifice-hotfix-2331/) | no |
| 925 | 2018-08-13 | Hotfix 23.3.2 | [Update 23#Hotfix 23.3.2](https://wiki.warframe.com/w/Update_23#Hotfix_23.3.2) | [forum](https://forums.warframe.com/topic/996876-the-sacrifice-hotfix-2332/) | no |
| 926 | 2018-08-16 | Update 23.4 | [Update 23#Update 23.4](https://wiki.warframe.com/w/Update_23#Update_23.4) | [forum](https://forums.warframe.com/topic/998116-the-sacrifice-update-2340/) | yes |
| 927 | 2018-08-16 | Hotfix 23.4.1 | [Update 23#Hotfix 23.4.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.4.1) | [forum](https://forums.warframe.com/topic/998190-the-sacrifice-hotfix-2341/) | no |
| 928 | 2018-08-17 | Hotfix 23.4.2 | [Update 23#Hotfix 23.4.2](https://wiki.warframe.com/w/Update_23#Hotfix_23.4.2) | [forum](https://forums.warframe.com/topic/998594-the-sacrifice-hotfix-2342/) | yes |
| 929 | 2018-08-24 | Update 23.5 | [Update 23#Update 23.5](https://wiki.warframe.com/w/Update_23#Update_23.5) | [forum](https://forums.warframe.com/topic/1001509-mask-of-the-revenant-update-2350/) | yes |
| 930 | 2018-08-30 | Update 23.6 | [Update 23#Update 23.6](https://wiki.warframe.com/w/Update_23#Update_23.6) | [forum](https://forums.warframe.com/topic/1003787-mask-of-the-revenant-update-2360/) | yes |
| 931 | 2018-08-30 | Hotfix 23.6.1 | [Update 23#Hotfix 23.6.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.6.1) | [forum](https://forums.warframe.com/topic/1003947-mask-of-the-revenant-hotfix-2361/) | no |
| 932 | 2018-08-31 | Hotfix 23.6.2 | [Update 23#Hotfix 23.6.2](https://wiki.warframe.com/w/Update_23#Hotfix_23.6.2) | [forum](https://forums.warframe.com/topic/1004345-mask-of-the-revenant-hotfix-2362/) | yes |
| 933 | 2018-09-06 | Update 23.7 | [Update 23#Update 23.7](https://wiki.warframe.com/w/Update_23#Update_23.7) | [forum](https://forums.warframe.com/topic/1006276-mask-of-the-revenant-update-2370/) | yes |
| 934 | 2018-09-06 | Hotfix 23.7.1 | [Update 23#Hotfix 23.7.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.7.1) | [forum](https://forums.warframe.com/topic/1006342-mask-of-the-revenant-hotfix-2371/) | yes |
| 935 | 2018-09-12 | Update 23.8 | [Update 23#Update 23.8](https://wiki.warframe.com/w/Update_23#Update_23.8) | [forum](https://forums.warframe.com/topic/1008095-mask-of-the-revenant-update-2380-23801-23802/) | yes |
| 936 | 2018-09-12 | Hotfix 23.8.0.1 | [Update 23#Hotfix 23.8.0.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.8.0.1) | [forum](https://forums.warframe.com/topic/1008095-mask-of-the-revenant-update-2380-23801-23802/) | no |
| 937 | 2018-09-12 | Hotfix 23.8.0.2 | [Update 23#Hotfix 23.8.0.2](https://wiki.warframe.com/w/Update_23#Hotfix_23.8.0.2) | [forum](https://forums.warframe.com/topic/1008095-mask-of-the-revenant-update-2380-23801-23802/) | no |
| 938 | 2018-09-14 | Hotfix 23.8.1 | [Update 23#Hotfix 23.8.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.8.1) | [forum](https://forums.warframe.com/topic/1008738-mask-of-the-revenant-hotfix-2381/) | no |
| 939 | 2018-09-19 | Hotfix 23.8.2 | [Update 23#Hotfix 23.8.2](https://wiki.warframe.com/w/Update_23#Hotfix_23.8.2) | [forum](https://forums.warframe.com/topic/1010324-mask-of-the-revenant-hotfix-2382/) | yes |
| 940 | 2018-09-25 | Update 23.9 | [Update 23#Update 23.9](https://wiki.warframe.com/w/Update_23#Update_23.9) | [forum](https://forums.warframe.com/topic/1011982-mask-of-the-revenant-chroma-prime-2390-23901/) | yes |
| 941 | 2018-09-25 | Hotfix 23.9.0.1 | [Update 23#Hotfix 23.9.0.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.9.0.1) | [forum](https://forums.warframe.com/topic/1011982-mask-of-the-revenant-chroma-prime-2390-23901/) | no |
| 942 | 2018-09-27 | Hotfix 23.9.1 | [Update 23#Hotfix 23.9.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.9.1) | [forum](https://forums.warframe.com/topic/1012649-mask-of-the-revenant-hotfix-2391/) | yes |
| 943 | 2018-10-12 | Update 23.10 | [Update 23#Update 23.10](https://wiki.warframe.com/w/Update_23#Update_23.10) | [forum](https://forums.warframe.com/topic/1016610-chimera-update-2310/) | yes |
| 944 | 2018-10-12 | Hotfix 23.10.1 | [Update 23#Hotfix 23.10.1](https://wiki.warframe.com/w/Update_23#Hotfix_23.10.1) | [forum](https://forums.warframe.com/topic/1016718-chimera-hotfix-23101/) | no |
| 945 | 2018-10-12 | Hotfix 23.10.2 | [Update 23#Hotfix 23.10.2](https://wiki.warframe.com/w/Update_23#Hotfix_23.10.2) | [forum](https://forums.warframe.com/topic/1016966-chimera-hotfix-23102/) | yes |
| 946 | 2018-10-15 | Hotfix 23.10.3 | [Update 23#Hotfix 23.10.3](https://wiki.warframe.com/w/Update_23#Hotfix_23.10.3) | [forum](https://forums.warframe.com/topic/1018682-chimera-hotfix-23103/) | yes |
| 947 | 2018-10-16 | Hotfix 23.10.4 | [Update 23#Hotfix 23.10.4](https://wiki.warframe.com/w/Update_23#Hotfix_23.10.4) | [forum](https://forums.warframe.com/topic/1019115-chimera-hotfix-23104/) | no |
| 948 | 2018-10-18 | Hotfix 23.10.5 | [Update 23#Hotfix 23.10.5](https://wiki.warframe.com/w/Update_23#Hotfix_23.10.5) | [forum](https://forums.warframe.com/topic/1019687-chimera-hotfix-23105/) | yes |
| 949 | 2018-10-18 | Hotfix 23.10.6 | [Update 23#Hotfix 23.10.6](https://wiki.warframe.com/w/Update_23#Hotfix_23.10.6) | [forum](https://forums.warframe.com/topic/1019814-chimera-hotfix-23106/) | yes |
| 950 | 2018-10-24 | Hotfix 23.10.7 | [Update 23#Hotfix 23.10.7](https://wiki.warframe.com/w/Update_23#Hotfix_23.10.7) | [forum](https://forums.warframe.com/topic/1021711-chimera-hotfix-23107/) | yes |
| 951 | 2018-10-25 | Hotfix 23.10.8 | [Update 23#Hotfix 23.10.8](https://wiki.warframe.com/w/Update_23#Hotfix_23.10.8) | [forum](https://forums.warframe.com/topic/1022013-chimera-hotfix-23108/) | no |
| 952 | 2018-11-08 | Update 24.0 | [Update 24#Update 24.0](https://wiki.warframe.com/w/Update_24#Update_24.0) | [forum](https://forums.warframe.com/topic/1025679-fortuna-update-240/) | yes |
| 953 | 2018-11-08 | Hotfix 24.0.1 | [Update 24#Hotfix 24.0.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.0.1) | [forum](https://forums.warframe.com/topic/1025890-fortuna-hotfix-2401/) | yes |
| 954 | 2018-11-09 | Hotfix 24.0.2 | [Update 24#Hotfix 24.0.2](https://wiki.warframe.com/w/Update_24#Hotfix_24.0.2) | [forum](https://forums.warframe.com/topic/1027194-fortuna-hotfix-2402/) | yes |
| 955 | 2018-11-10 | Hotfix 24.0.3 | [Update 24#Hotfix 24.0.3](https://wiki.warframe.com/w/Update_24#Hotfix_24.0.3) | [forum](https://forums.warframe.com/topic/1028404-fortuna-hotfix-2403/) | no |
| 956 | 2018-11-12 | Hotfix 24.0.4 | [Update 24#Hotfix 24.0.4](https://wiki.warframe.com/w/Update_24#Hotfix_24.0.4) | [forum](https://forums.warframe.com/topic/1030143-fortuna-hotfix-2404/) | yes |
| 957 | 2018-11-12 | Hotfix 24.0.5 | [Update 24#Hotfix 24.0.5](https://wiki.warframe.com/w/Update_24#Hotfix_24.0.5) | [forum](https://forums.warframe.com/topic/1030252-fortuna-hotfix-2405/) | no |
| 958 | 2018-11-13 | Hotfix 24.0.6 | [Update 24#Hotfix 24.0.6](https://wiki.warframe.com/w/Update_24#Hotfix_24.0.6) | [forum](https://forums.warframe.com/topic/1030837-fortuna-hotfix-2406/) | yes |
| 959 | 2018-11-15 | Hotfix 24.0.7 | [Update 24#Hotfix 24.0.7](https://wiki.warframe.com/w/Update_24#Hotfix_24.0.7) | [forum](https://forums.warframe.com/topic/1032058-fortuna-hotfix-2407/) | yes |
| 960 | 2018-11-15 | Hotfix 24.0.8 | [Update 24#Hotfix 24.0.8](https://wiki.warframe.com/w/Update_24#Hotfix_24.0.8) | [forum](https://forums.warframe.com/topic/1032170-fortuna-hotfix-2408/) | no |
| 961 | 2018-11-21 | Hotfix 24.0.9 | [Update 24#Hotfix 24.0.9](https://wiki.warframe.com/w/Update_24#Hotfix_24.0.9) | [forum](https://forums.warframe.com/topic/1035270-fortuna-hotfix-2409/) | yes |
| 962 | 2018-11-21 | Hotfix 24.0.10 | [Update 24#Hotfix 24.0.10](https://wiki.warframe.com/w/Update_24#Hotfix_24.0.10) | [forum](https://forums.warframe.com/topic/1035481-fortuna-hotfix-24010/) | yes |
| 963 | 2018-11-22 | Update 24.1 | [Update 24#Update 24.1](https://wiki.warframe.com/w/Update_24#Update_24.1) | [forum](https://forums.warframe.com/topic/1035982-fortuna-update-2410-tennogen-round-14/) | yes |
| 964 | 2018-11-23 | Hotfix 24.1.1 | [Update 24#Hotfix 24.1.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.1.1) | [forum](https://forums.warframe.com/topic/1036429-fortuna-hotfix-2411-24111/) | no |
| 965 | 2018-11-23 | Hotfix 24.1.1.1 | [Update 24#Hotfix 24.1.1.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.1.1.1) | [forum](https://forums.warframe.com/topic/1036429-fortuna-hotfix-2411-24111/) | yes |
| 966 | 2018-11-29 | Hotfix 24.1.2 | [Update 24#Hotfix 24.1.2](https://wiki.warframe.com/w/Update_24#Hotfix_24.1.2) | [forum](https://forums.warframe.com/topic/1038856-fortuna-hotfix-2412-24121/) | yes |
| 967 | 2018-11-29 | Hotfix 24.1.2.1 | [Update 24#Hotfix 24.1.2.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.1.2.1) | [forum](https://forums.warframe.com/topic/1038856-fortuna-hotfix-2412-24121/) | no |
| 968 | 2018-12-05 | Hotfix 24.1.3 | [Update 24#Hotfix 24.1.3](https://wiki.warframe.com/w/Update_24#Hotfix_24.1.3) | [forum](https://forums.warframe.com/topic/1040912-fortuna-hotfix-2413-24131/) | no |
| 969 | 2018-12-05 | Hotfix 24.1.3.1 | [Update 24#Hotfix 24.1.3.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.1.3.1) | [forum](https://forums.warframe.com/topic/1040912-fortuna-hotfix-2413-24131/) | no |
| 970 | 2018-12-06 | Hotfix 24.1.3.2 | [Update 24#Hotfix 24.1.3.2](https://wiki.warframe.com/w/Update_24#Hotfix_24.1.3.2) | [forum](https://forums.warframe.com/topic/1041297-fortuna-hotfix-24132/) | no |
| 971 | 2018-12-10 | Hotfix 24.1.4 | [Update 24#Hotfix 24.1.4](https://wiki.warframe.com/w/Update_24#Hotfix_24.1.4) | [forum](https://forums.warframe.com/topic/1042413-fortuna-hotfix-2414/) | no |
| 972 | 2018-12-13 | Hotfix 24.1.5 | [Update 24#Hotfix 24.1.5](https://wiki.warframe.com/w/Update_24#Hotfix_24.1.5) | [forum](https://forums.warframe.com/topic/1043389-fortuna-hotfix-2415/) | no |
| 973 | 2018-12-18 | Update 24.2 | [Update 24#Update 24.2](https://wiki.warframe.com/w/Update_24#Update_24.2) | [forum](https://forums.warframe.com/topic/1044890-fortuna-the-profit-taker-update-242/) | yes |
| 974 | 2018-12-18 | Hotfix 24.2.1 | [Update 24#Hotfix 24.2.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.1) | [forum](https://forums.warframe.com/topic/1044968-fortuna-hotfix-2421/) | no |
| 975 | 2018-12-18 | Hotfix 24.2.2 | [Update 24#Hotfix 24.2.2](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.2) | [forum](https://forums.warframe.com/topic/1045159-fortuna-mesa-prime-hotfix-2422/) | yes |
| 976 | 2018-12-19 | Hotfix 24.2.3 | [Update 24#Hotfix 24.2.3](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.3) | [forum](https://forums.warframe.com/topic/1045817-fortuna-mesa-prime-hotfix-2423/) | no |
| 977 | 2018-12-19 | Hotfix 24.2.4 | [Update 24#Hotfix 24.2.4](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.4) | [forum](https://forums.warframe.com/topic/1045982-fortuna-hotfix-2424/) | yes |
| 978 | 2018-12-20 | Hotfix 24.2.5 | [Update 24#Hotfix 24.2.5](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.5) | [forum](https://forums.warframe.com/topic/1046112-fortuna-hotfix-2425/) | yes |
| 979 | 2018-12-20 | Hotfix 24.2.6 | [Update 24#Hotfix 24.2.6](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.6) | [forum](https://forums.warframe.com/topic/1046637-fortuna-hotfix-2426/) | yes |
| 980 | 2019-01-09 | Hotfix 24.2.7.1 | [Update 24#Hotfix 24.2.7.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.7.1) | [forum](https://forums.warframe.com/topic/1052727-fortuna-hotfix-2427-24271/) | no |
| 981 | 2019-01-15 | Hotfix 24.2.8 | [Update 24#Hotfix 24.2.8](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.8) | [forum](https://forums.warframe.com/topic/1054314-fortuna-hotfix-2428/) | no |
| 982 | 2019-01-18 | Hotfix 24.2.9 | [Update 24#Hotfix 24.2.9](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.9) | [forum](https://forums.warframe.com/topic/1055092-fortuna-hotfix-2429-24291/) | yes |
| 983 | 2019-01-18 | Hotfix 24.2.9.1 | [Update 24#Hotfix 24.2.9.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.9.1) | [forum](https://forums.warframe.com/topic/1055092-fortuna-hotfix-2429-24291/) | no |
| 984 | 2019-01-23 | Hotfix 24.2.10 | [Update 24#Hotfix 24.2.10](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.10) | [forum](https://forums.warframe.com/topic/1056534-fortuna-hotfix-24210/) | yes |
| 985 | 2019-01-29 | Hotfix 24.2.11 | [Update 24#Hotfix 24.2.11](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.11) | [forum](https://forums.warframe.com/topic/1057949-fortuna-hotfix-24211/) | yes |
| 986 | 2019-01-30 | Hotfix 24.2.12 | [Update 24#Hotfix 24.2.12](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.12) | [forum](https://forums.warframe.com/topic/1058298-fortuna-hotfix-24212/) | no |
| 987 | 2019-02-06 | Hotfix 24.2.13 | [Update 24#Hotfix 24.2.13](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.13) | [forum](https://forums.warframe.com/topic/1059874-fortuna-hotfix-24213/) | no |
| 988 | 2019-02-08 | Hotfix 24.2.14 | [Update 24#Hotfix 24.2.14](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.14) | [forum](https://forums.warframe.com/topic/1060398-fortuna-hotfix-24214/) | no |
| 989 | 2019-02-15 | Hotfix 24.2.15 | [Update 24#Hotfix 24.2.15](https://wiki.warframe.com/w/Update_24#Hotfix_24.2.15) | [forum](https://forums.warframe.com/topic/1061972-fortuna-hotfix-24215/) | no |
| 990 | 2019-02-27 | Update 24.3 | [Update 24#Update 24.3](https://wiki.warframe.com/w/Update_24#Update_24.3) | [forum](https://forums.warframe.com/topic/1064591-fortuna-update-2430-nightwave/) | yes |
| 991 | 2019-02-27 | Hotfix 24.3.1 | [Update 24#Hotfix 24.3.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.3.1) | [forum](https://forums.warframe.com/topic/1064720-fortuna-hotfix-2431-nightwave/) | no |
| 992 | 2019-02-28 | Hotfix 24.3.2 | [Update 24#Hotfix 24.3.2](https://wiki.warframe.com/w/Update_24#Hotfix_24.3.2) | [forum](https://forums.warframe.com/topic/1065095-fortuna-hotfix-2432-nightwave/) | no |
| 993 | 2019-03-01 | Hotfix 24.3.3 | [Update 24#Hotfix 24.3.3](https://wiki.warframe.com/w/Update_24#Hotfix_24.3.3) | [forum](https://forums.warframe.com/topic/1065360-fortuna-hotfix-2433-nightwave/) | no |
| 994 | 2019-03-08 | Update 24.4 | [Update 24#Update 24.4](https://wiki.warframe.com/w/Update_24#Update_24.4) | [forum](https://forums.warframe.com/topic/1067397-buried-debts-update-2440/) | yes |
| 995 | 2019-03-08 | Hotfix 24.4.1 | [Update 24#Hotfix 24.4.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.4.1) | [forum](https://forums.warframe.com/topic/1067531-buried-debts-hotfix-2441/) | yes |
| 996 | 2019-03-08 | Hotfix 24.4.2 | [Update 24#Hotfix 24.4.2](https://wiki.warframe.com/w/Update_24#Hotfix_24.4.2) | [forum](https://forums.warframe.com/topic/1068218-buried-debts-hotfix-2442/) | yes |
| 997 | 2019-03-09 | Hotfix 24.4.3 | [Update 24#Hotfix 24.4.3](https://wiki.warframe.com/w/Update_24#Hotfix_24.4.3) | [forum](https://forums.warframe.com/topic/1068816-buried-debts-hotfix-2443/) | no |
| 998 | 2019-03-11 | Hotfix 24.4.4 | [Update 24#Hotfix 24.4.4](https://wiki.warframe.com/w/Update_24#Hotfix_24.4.4) | [forum](https://forums.warframe.com/topic/1069857-buried-debts-hotfix-2444-24441/) | yes |
| 999 | 2019-03-11 | Hotfix 24.4.4.1 | [Update 24#Hotfix 24.4.4.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.4.4.1) | [forum](https://forums.warframe.com/topic/1069857-buried-debts-hotfix-2444-24441/) | no |
| 1000 | 2019-03-14 | Update 24.5 | [Update 24#Update 24.5](https://wiki.warframe.com/w/Update_24#Update_24.5) | [forum](https://forums.warframe.com/topic/1070992-buried-debts-update-2450/) | yes |
| 1001 | 2019-03-15 | Hotfix 24.5.1 | [Update 24#Hotfix 24.5.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.5.1) | [forum](https://forums.warframe.com/topic/1071547-buried-debts-hotfix-2451/) | no |
| 1002 | 2019-03-18 | Hotfix 24.5.2 | [Update 24#Hotfix 24.5.2](https://wiki.warframe.com/w/Update_24#Hotfix_24.5.2) | [forum](https://forums.warframe.com/topic/1072987-buried-debts-hotfix-2452/) | no |
| 1003 | 2019-03-19 | Hotfix 24.5.3 | [Update 24#Hotfix 24.5.3](https://wiki.warframe.com/w/Update_24#Hotfix_24.5.3) | [forum](https://forums.warframe.com/topic/1073342-buried-debts-hotfix-2453/) | yes |
| 1004 | 2019-03-20 | Hotfix 24.5.4 | [Update 24#Hotfix 24.5.4](https://wiki.warframe.com/w/Update_24#Hotfix_24.5.4) | [forum](https://forums.warframe.com/topic/1073818-buried-debts-hotfix-2454-24541/) | no |
| 1005 | 2019-03-20 | Hotfix 24.5.4.1 | [Update 24#Hotfix 24.5.4.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.5.4.1) | [forum](https://forums.warframe.com/topic/1073818-buried-debts-hotfix-2454-24541/) | no |
| 1006 | 2019-03-25 | Hotfix 24.5.5 | [Update 24#Hotfix 24.5.5](https://wiki.warframe.com/w/Update_24#Hotfix_24.5.5) | [forum](https://forums.warframe.com/topic/1076040-buried-debts-hotfix-2455/) | yes |
| 1007 | 2019-03-26 | Hotfix 24.5.6 | [Update 24#Hotfix 24.5.6](https://wiki.warframe.com/w/Update_24#Hotfix_24.5.6) | [forum](https://forums.warframe.com/topic/1076435-buried-debts-hotfix-2456/) | yes |
| 1008 | 2019-03-28 | Hotfix 24.5.7 | [Update 24#Hotfix 24.5.7](https://wiki.warframe.com/w/Update_24#Hotfix_24.5.7) | [forum](https://forums.warframe.com/topic/1077145-buried-debts-hotfix-2457/) | yes |
| 1009 | 2019-04-02 | Hotfix 24.5.8 | [Update 24#Hotfix 24.5.8](https://wiki.warframe.com/w/Update_24#Hotfix_24.5.8) | [forum](https://forums.warframe.com/topic/1078777-equinox-prime-hotfix-2458-24581/) | yes |
| 1010 | 2019-04-02 | Hotfix 24.5.8.1 | [Update 24#Hotfix 24.5.8.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.5.8.1) | [forum](https://forums.warframe.com/topic/1078777-equinox-prime-hotfix-2458-24581/) | no |
| 1011 | 2019-04-04 | Update 24.6 | [Update 24#Update 24.6](https://wiki.warframe.com/w/Update_24#Update_24.6) | [forum](https://forums.warframe.com/topic/1079621-plains-of-eidolon-remaster-update-2460/) | yes |
| 1012 | 2019-04-05 | Hotfix 24.6.1 | [Update 24#Hotfix 24.6.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.6.1) | [forum](https://forums.warframe.com/topic/1079735-plains-of-eidolon-remaster-hotfix-2461/) | yes |
| 1013 | 2019-04-05 | Hotfix 24.6.2 | [Update 24#Hotfix 24.6.2](https://wiki.warframe.com/w/Update_24#Hotfix_24.6.2) | [forum](https://forums.warframe.com/topic/1080295-plains-of-eidolon-remaster-hotfix-2462-24621/) | yes |
| 1014 | 2019-04-05 | Hotfix 24.6.2.1 | [Update 24#Hotfix 24.6.2.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.6.2.1) | [forum](https://forums.warframe.com/topic/1080295-plains-of-eidolon-remaster-hotfix-2462-24621/) | yes |
| 1015 | 2019-04-10 | Update 24.7 | [Update 24#Update 24.7](https://wiki.warframe.com/w/Update_24#Update_24.7) | [forum](https://forums.warframe.com/topic/1082779-plains-of-eidolon-remaster-update-2470-24701/) | yes |
| 1016 | 2019-04-10 | Hotfix 24.7.0.1 | [Update 24#Hotfix 24.7.0.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.7.0.1) | [forum](https://forums.warframe.com/topic/1082779-plains-of-eidolon-remaster-update-2470-24701/) | no |
| 1017 | 2019-04-11 | Hotfix 24.7.1 | [Update 24#Hotfix 24.7.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.7.1) | [forum](https://forums.warframe.com/topic/1083262-plains-of-eidolon-remaster-hotfix-2471/) | no |
| 1018 | 2019-04-17 | Hotfix 24.7.2 | [Update 24#Hotfix 24.7.2](https://wiki.warframe.com/w/Update_24#Hotfix_24.7.2) | [forum](https://forums.warframe.com/topic/1085611-plains-of-eidolon-remaster-hotfix-2472/) | no |
| 1019 | 2019-04-22 | Hotfix 24.7.3 | [Update 24#Hotfix 24.7.3](https://wiki.warframe.com/w/Update_24#Hotfix_24.7.3) | [forum](https://forums.warframe.com/topic/1087205-plains-of-eidolon-remaster-hotfix-2473/) | yes |
| 1020 | 2019-04-24 | Update 24.8 | [Update 24#Update 24.8](https://wiki.warframe.com/w/Update_24#Update_24.8) | [forum](https://forums.warframe.com/topic/1087864-plains-of-eidolon-remaster-update-2480/) | yes |
| 1021 | 2019-04-26 | Hotfix 24.8.1 | [Update 24#Hotfix 24.8.1](https://wiki.warframe.com/w/Update_24#Hotfix_24.8.1) | [forum](https://forums.warframe.com/topic/1088451-plains-of-eidolon-remaster-hotfix-2481/) | yes |
| 1022 | 2019-04-30 | Hotfix 24.8.2 | [Update 24#Hotfix 24.8.2](https://wiki.warframe.com/w/Update_24#Hotfix_24.8.2) | [forum](https://forums.warframe.com/topic/1089501-plains-of-eidolon-remaster-hotfix-2482/) | no |
| 1023 | 2019-05-10 | Hotfix 24.8.3 | [Update 24#Hotfix 24.8.3](https://wiki.warframe.com/w/Update_24#Hotfix_24.8.3) | [forum](https://forums.warframe.com/topic/1092041-plains-of-eidolon-remaster-hotfix-2483/) | yes |
| 1024 | 2019-05-22 | Update 25.0 | [Update 25#Update 25.0](https://wiki.warframe.com/w/Update_25#Update_25.0) | [forum](https://forums.warframe.com/topic/1094942-the-jovian-concord-update-25/) | yes |
| 1025 | 2019-05-23 | Hotfix 25.0.1 | [Update 25#Hotfix 25.0.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.0.1) | [forum](https://forums.warframe.com/topic/1095160-the-jovian-concord-hotfix-2501/) | no |
| 1026 | 2019-05-23 | Hotfix 25.0.2 | [Update 25#Hotfix 25.0.2](https://wiki.warframe.com/w/Update_25#Hotfix_25.0.2) | [forum](https://forums.warframe.com/topic/1095724-the-jovian-concord-hotfix-2502-25021/) | yes |
| 1027 | 2019-05-23 | Hotfix 25.0.2.1 | [Update 25#Hotfix 25.0.2.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.0.2.1) | [forum](https://forums.warframe.com/topic/1095724-the-jovian-concord-hotfix-2502-25021/) | yes |
| 1028 | 2019-05-24 | Hotfix 25.0.3 | [Update 25#Hotfix 25.0.3](https://wiki.warframe.com/w/Update_25#Hotfix_25.0.3) | [forum](https://forums.warframe.com/topic/1096333-the-jovian-concord-hotfix-2503/) | yes |
| 1029 | 2019-05-28 | Hotfix 25.0.4 | [Update 25#Hotfix 25.0.4](https://wiki.warframe.com/w/Update_25#Hotfix_25.0.4) | [forum](https://forums.warframe.com/topic/1098019-the-jovian-concord-hotfix-2504/) | yes |
| 1030 | 2019-05-28 | Hotfix 25.0.5 | [Update 25#Hotfix 25.0.5](https://wiki.warframe.com/w/Update_25#Hotfix_25.0.5) | [forum](https://forums.warframe.com/topic/1098082-the-jovian-concord-hotfix-2505/) | no |
| 1031 | 2019-05-29 | Hotfix 25.0.6 | [Update 25#Hotfix 25.0.6](https://wiki.warframe.com/w/Update_25#Hotfix_25.0.6) | [forum](https://forums.warframe.com/topic/1098415-the-jovian-concord-hotfix-2506/) | yes |
| 1032 | 2019-05-30 | Hotfix 25.0.7 | [Update 25#Hotfix 25.0.7](https://wiki.warframe.com/w/Update_25#Hotfix_25.0.7) | [forum](https://forums.warframe.com/topic/1098762-the-jovian-concord-hotfix-2507/) | yes |
| 1033 | 2019-05-31 | Hotfix 25.0.8 | [Update 25#Hotfix 25.0.8](https://wiki.warframe.com/w/Update_25#Hotfix_25.0.8) | [forum](https://forums.warframe.com/topic/1099109-the-jovian-concord-hotfix-2508/) | yes |
| 1034 | 2019-06-05 | Update 25.1 | [Update 25#Update 25.1](https://wiki.warframe.com/w/Update_25#Update_25.1) | [forum](https://forums.warframe.com/topic/1100452-the-jovian-concord-update-2510/) | yes |
| 1035 | 2019-06-06 | Hotfix 25.1.1 | [Update 25#Hotfix 25.1.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.1.1) | [forum](https://forums.warframe.com/topic/1100799-the-jovian-concord-hotfix-2511/) | no |
| 1036 | 2019-06-12 | Hotfix 25.1.2 | [Update 25#Hotfix 25.1.2](https://wiki.warframe.com/w/Update_25#Hotfix_25.1.2) | [forum](https://forums.warframe.com/topic/1102274-the-jovian-concord-hotfix-2512-25121/) | yes |
| 1037 | 2019-06-12 | Hotfix 25.1.2.1 | [Update 25#Hotfix 25.1.2.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.1.2.1) | [forum](https://forums.warframe.com/topic/1102274-the-jovian-concord-hotfix-2512-25121/) | no |
| 1038 | 2019-06-14 | Hotfix 25.1.3 | [Update 25#Hotfix 25.1.3](https://wiki.warframe.com/w/Update_25#Hotfix_25.1.3) | [forum](https://forums.warframe.com/topic/1102887-the-jovian-concord-hotfix-2513/) | yes |
| 1039 | 2019-06-19 | Update 25.2 | [Update 25#Update 25.2](https://wiki.warframe.com/w/Update_25#Update_25.2) | [forum](https://forums.warframe.com/topic/1104200-the-jovian-concord-update-2520/) | yes |
| 1040 | 2019-06-20 | Hotfix 25.2.1 | [Update 25#Hotfix 25.2.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.2.1) | [forum](https://forums.warframe.com/topic/1104491-the-jovian-concord-hotfix-2521/) | no |
| 1041 | 2019-06-21 | Hotfix 25.2.2 | [Update 25#Hotfix 25.2.2](https://wiki.warframe.com/w/Update_25#Hotfix_25.2.2) | [forum](https://forums.warframe.com/topic/1104781-the-jovian-concord-hotfix-2522/) | no |
| 1042 | 2019-06-25 | Hotfix 25.2.3 | [Update 25#Hotfix 25.2.3](https://wiki.warframe.com/w/Update_25#Hotfix_25.2.3) | [forum](https://forums.warframe.com/topic/1105676-the-jovian-concord-hotfix-2523/) | yes |
| 1043 | 2019-06-27 | Hotfix 25.2.4 | [Update 25#Hotfix 25.2.4](https://wiki.warframe.com/w/Update_25#Hotfix_25.2.4) | [forum](https://forums.warframe.com/topic/1106175-the-jovian-concord-hotfix-2524/) | no |
| 1044 | 2019-07-06 | Update 25.3 | [Update 25#Update 25.3](https://wiki.warframe.com/w/Update_25#Update_25.3) | [forum](https://forums.warframe.com/topic/1108021-wukong-prime-update-2530/) | no |
| 1045 | 2019-07-08 | Hotfix 25.3.1 | [Update 25#Hotfix 25.3.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.3.1) | [forum](https://forums.warframe.com/topic/1108983-wukong-prime-hotfix-2531/) | no |
| 1046 | 2019-07-12 | Hotfix 25.3.2 | [Update 25#Hotfix 25.3.2](https://wiki.warframe.com/w/Update_25#Hotfix_25.3.2) | [forum](https://forums.warframe.com/topic/1110370-wukong-prime-hotfix-2532-25321/) | yes |
| 1047 | 2019-07-12 | Hotfix 25.3.2.1 | [Update 25#Hotfix 25.3.2.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.3.2.1) | [forum](https://forums.warframe.com/topic/1110370-wukong-prime-hotfix-2532-25321/) | no |
| 1048 | 2019-07-16 | Hotfix 25.3.3 | [Update 25#Hotfix 25.3.3](https://wiki.warframe.com/w/Update_25#Hotfix_25.3.3) | [forum](https://forums.warframe.com/topic/1111888-prime-vault-hotfix-2533-25331/) | yes |
| 1049 | 2019-07-16 | Hotfix 25.3.3.1 | [Update 25#Hotfix 25.3.3.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.3.3.1) | [forum](https://forums.warframe.com/topic/1111888-prime-vault-hotfix-2533-25331/) | no |
| 1050 | 2019-07-18 | Update 25.4 | [Update 25#Update 25.4](https://wiki.warframe.com/w/Update_25#Update_25.4) | [forum](https://forums.warframe.com/topic/1112632-tenno-reinforcements-update-2540/) | no |
| 1051 | 2019-07-24 | Hotfix 25.4.1 | [Update 25#Hotfix 25.4.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.4.1) | [forum](https://forums.warframe.com/topic/1114367-hotfix-2541-25411/) | yes |
| 1052 | 2019-07-24 | Hotfix 25.4.1.1 | [Update 25#Hotfix 25.4.1.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.4.1.1) | [forum](https://forums.warframe.com/topic/1114367-hotfix-2541-25411/) | no |
| 1053 | 2019-07-25 | Hotfix 25.4.2 | [Update 25#Hotfix 25.4.2](https://wiki.warframe.com/w/Update_25#Hotfix_25.4.2) | [forum](https://forums.warframe.com/topic/1114731-hotfix-2542/) | no |
| 1054 | 2019-07-26 | Hotfix 25.4.3 | [Update 25#Hotfix 25.4.3](https://wiki.warframe.com/w/Update_25#Hotfix_25.4.3) | [forum](https://forums.warframe.com/topic/1115040-hotfix-2543/) | no |
| 1055 | 2019-07-31 | Update 25.5 | [Update 25#Update 25.5](https://wiki.warframe.com/w/Update_25#Update_25.5) | [forum](https://forums.warframe.com/topic/1116515-wukong-deluxe-update-2550-25501/) | yes |
| 1056 | 2019-07-31 | Hotfix 25.5.0.1 | [Update 25#Hotfix 25.5.0.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.5.0.1) | [forum](https://forums.warframe.com/topic/1116515-wukong-deluxe-update-2550-25501/) | no |
| 1057 | 2019-08-02 | Hotfix 25.5.1 | [Update 25#Hotfix 25.5.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.5.1) | [forum](https://forums.warframe.com/topic/1117121-wukong-deluxe-hotfix-2551-2552/) | no |
| 1058 | 2019-08-02 | Hotfix 25.5.2 | [Update 25#Hotfix 25.5.2](https://wiki.warframe.com/w/Update_25#Hotfix_25.5.2) | [forum](https://forums.warframe.com/topic/1117121-wukong-deluxe-hotfix-2551-2552/) | no |
| 1059 | 2019-08-06 | Hotfix 25.5.3 | [Update 25#Hotfix 25.5.3](https://wiki.warframe.com/w/Update_25#Hotfix_25.5.3) | [forum](https://forums.warframe.com/topic/1118336-wukong-deluxe-hotfix-2553/) | no |
| 1060 | 2019-08-06 | Hotfix 25.5.4 | [Update 25#Hotfix 25.5.4](https://wiki.warframe.com/w/Update_25#Hotfix_25.5.4) | [forum](https://forums.warframe.com/topic/1118374-wukong-deluxe-hotfix-2554/) | no |
| 1061 | 2019-08-08 | Update 25.6 | [Update 25#Update 25.6](https://wiki.warframe.com/w/Update_25#Update_25.6) | [forum](https://forums.warframe.com/topic/1118825-augment-tweaks-update-2560/) | yes |
| 1062 | 2019-08-08 | Hotfix 25.6.1 | [Update 25#Hotfix 25.6.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.6.1) | [forum](https://forums.warframe.com/topic/1118930-augment-tweaks-hotfix-2561/) | no |
| 1063 | 2019-08-09 | Hotfix 25.6.2 | [Update 25#Hotfix 25.6.2](https://wiki.warframe.com/w/Update_25#Hotfix_25.6.2) | [forum](https://forums.warframe.com/topic/1119199-augment-tweaks-hotfix-2562/) | no |
| 1064 | 2019-08-14 | Hotfix 25.6.3 | [Update 25#Hotfix 25.6.3](https://wiki.warframe.com/w/Update_25#Hotfix_25.6.3) | [forum](https://forums.warframe.com/topic/1120514-hotfix-2563/) | yes |
| 1065 | 2019-08-29 | Update 25.7 | [Update 25#Update 25.7](https://wiki.warframe.com/w/Update_25#Update_25.7) | [forum](https://forums.warframe.com/topic/1123841-saint-of-altra-update-2570/) | yes |
| 1066 | 2019-08-30 | Hotfix 25.7.1 | [Update 25#Hotfix 25.7.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.7.1) | [forum](https://forums.warframe.com/topic/1123946-hotfix-2571/) | no |
| 1067 | 2019-08-30 | Hotfix 25.7.2 | [Update 25#Hotfix 25.7.2](https://wiki.warframe.com/w/Update_25#Hotfix_25.7.2) | [forum](https://forums.warframe.com/topic/1124402-hotfix-2572-25721/) | yes |
| 1068 | 2019-08-30 | Hotfix 25.7.2.1 | [Update 25#Hotfix 25.7.2.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.7.2.1) | [forum](https://forums.warframe.com/topic/1124402-hotfix-2572-25721/) | no |
| 1069 | 2019-09-03 | Hotfix 25.7.3 | [Update 25#Hotfix 25.7.3](https://wiki.warframe.com/w/Update_25#Hotfix_25.7.3) | [forum](https://forums.warframe.com/topic/1125828-prime-vault-hotfix-2573-25731/) | yes |
| 1070 | 2019-09-03 | Hotfix 25.7.3.1 | [Update 25#Hotfix 25.7.3.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.7.3.1) | [forum](https://forums.warframe.com/topic/1125828-prime-vault-hotfix-2573-25731/) | yes |
| 1071 | 2019-09-05 | Hotfix 25.7.4 | [Update 25#Hotfix 25.7.4](https://wiki.warframe.com/w/Update_25#Hotfix_25.7.4) | [forum](https://forums.warframe.com/topic/1126459-prime-vault-hotfix-2574-25741/) | yes |
| 1072 | 2019-09-05 | Hotfix 25.7.4.1 | [Update 25#Hotfix 25.7.4.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.7.4.1) | [forum](https://forums.warframe.com/topic/1126459-prime-vault-hotfix-2574-25741/) | no |
| 1073 | 2019-09-09 | Hotfix 25.7.5 | [Update 25#Hotfix 25.7.5](https://wiki.warframe.com/w/Update_25#Hotfix_25.7.5) | [forum](https://forums.warframe.com/topic/1127427-prime-vault-hotfix-2575/) | yes |
| 1074 | 2019-09-18 | Hotfix 25.7.6 | [Update 25#Hotfix 25.7.6](https://wiki.warframe.com/w/Update_25#Hotfix_25.7.6) | [forum](https://forums.warframe.com/topic/1129207-arbitrations-revisited-hotfix-2576/) | yes |
| 1075 | 2019-09-26 | Hotfix 25.7.7 | [Update 25#Hotfix 25.7.7](https://wiki.warframe.com/w/Update_25#Hotfix_25.7.7) | [forum](https://forums.warframe.com/topic/1130656-tennogen-nightwave-episode-5-hotfix-2577/) | yes |
| 1076 | 2019-09-26 | Hotfix 25.7.8 | [Update 25#Hotfix 25.7.8](https://wiki.warframe.com/w/Update_25#Hotfix_25.7.8) | [forum](https://forums.warframe.com/topic/1130720-tennogen-nightwave-episode-5-hotfix-2578/) | yes |
| 1077 | 2019-10-01 | Update 25.8 | [Update 25#Update 25.8](https://wiki.warframe.com/w/Update_25#Update_25.8) | [forum](https://forums.warframe.com/topic/1131643-atlas-prime-update-2580-25801/) | yes |
| 1078 | 2019-10-02 | Hotfix 25.8.0.1 | [Update 25#Hotfix 25.8.0.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.8.0.1) | [forum](https://forums.warframe.com/topic/1131643-atlas-prime-update-2580-25801/) | no |
| 1079 | 2019-10-09 | Hotfix 25.8.1 | [Update 25#Hotfix 25.8.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.8.1) | [forum](https://forums.warframe.com/topic/1133158-atlas-prime-hotfix-2581-25811/) | yes |
| 1080 | 2019-10-09 | Hotfix 25.8.1.1 | [Update 25#Hotfix 25.8.1.1](https://wiki.warframe.com/w/Update_25#Hotfix_25.8.1.1) | [forum](https://forums.warframe.com/topic/1133158-atlas-prime-hotfix-2581-25811/) | no |
| 1081 | 2019-10-18 | Hotfix 25.8.2 | [Update 25#Hotfix 25.8.2](https://wiki.warframe.com/w/Update_25#Hotfix_25.8.2) | [forum](https://forums.warframe.com/topic/1134461-atlas-prime-hotfix-2582/) | no |
| 1082 | 2019-10-31 | Update 26.0 | [Update 26#Update 26.0](https://wiki.warframe.com/w/Update_26#Update_26.0) | [forum](https://forums.warframe.com/topic/1136784-update-26-the-old-blood/) | yes |
| 1083 | 2019-10-31 | Hotfix 26.0.1 | [Update 26#Hotfix 26.0.1](https://wiki.warframe.com/w/Update_26#Hotfix_26.0.1) | [forum](https://forums.warframe.com/topic/1136833-the-old-blood-hotfix-2601/) | no |
| 1084 | 2019-11-01 | Hotfix 26.0.2 | [Update 26#Hotfix 26.0.2](https://wiki.warframe.com/w/Update_26#Hotfix_26.0.2) | [forum](https://forums.warframe.com/topic/1137019-the-old-blood-hotfix-2602/) | no |
| 1085 | 2019-11-01 | Hotfix 26.0.3 | [Update 26#Hotfix 26.0.3](https://wiki.warframe.com/w/Update_26#Hotfix_26.0.3) | [forum](https://forums.warframe.com/topic/1137487-the-old-blood-hotfix-2603/) | yes |
| 1086 | 2019-11-05 | Hotfix 26.0.4 | [Update 26#Hotfix 26.0.4](https://wiki.warframe.com/w/Update_26#Hotfix_26.0.4) | [forum](https://forums.warframe.com/topic/1139431-the-old-blood-hotfix-2604-26041/) | yes |
| 1087 | 2019-11-05 | Hotfix 26.0.4.1 | [Update 26#Hotfix 26.0.4.1](https://wiki.warframe.com/w/Update_26#Hotfix_26.0.4.1) | [forum](https://forums.warframe.com/topic/1139431-the-old-blood-hotfix-2604-26041/) | no |
| 1088 | 2019-11-06 | Hotfix 26.0.5 | [Update 26#Hotfix 26.0.5](https://wiki.warframe.com/w/Update_26#Hotfix_26.0.5) | [forum](https://forums.warframe.com/topic/1139999-the-old-blood-hotfix-2605/) | yes |
| 1089 | 2019-11-07 | Hotfix 26.0.6 | [Update 26#Hotfix 26.0.6](https://wiki.warframe.com/w/Update_26#Hotfix_26.0.6) | [forum](https://forums.warframe.com/topic/1140467-the-old-blood-hotfix-2606-26061/) | yes |
| 1090 | 2019-11-07 | Hotfix 26.0.6.1 | [Update 26#Hotfix 26.0.6.1](https://wiki.warframe.com/w/Update_26#Hotfix_26.0.6.1) | [forum](https://forums.warframe.com/topic/1140467-the-old-blood-hotfix-2606-26061/) | no |
| 1091 | 2019-11-14 | Hotfix 26.0.7 | [Update 26#Hotfix 26.0.7](https://wiki.warframe.com/w/Update_26#Hotfix_26.0.7) | [forum](https://forums.warframe.com/topic/1142475-the-old-blood-hotfix-2607/) | yes |
| 1092 | 2019-11-19 | Hotfix 26.0.8 | [Update 26#Hotfix 26.0.8](https://wiki.warframe.com/w/Update_26#Hotfix_26.0.8) | [forum](https://forums.warframe.com/topic/1143840-the-old-blood-prime-vault-2608-26081/) | yes |
| 1093 | 2019-11-19 | Hotfix 26.0.8.1 | [Update 26#Hotfix 26.0.8.1](https://wiki.warframe.com/w/Update_26#Hotfix_26.0.8.1) | [forum](https://forums.warframe.com/topic/1143840-the-old-blood-prime-vault-2608-26081/) | no |
| 1094 | 2019-11-22 | Update 26.1 | [Update 26#Update 26.1](https://wiki.warframe.com/w/Update_26#Update_26.1) | [forum](https://forums.warframe.com/topic/1144842-rising-tide-update-261/) | yes |
| 1095 | 2019-11-23 | Hotfix 26.1.1 | [Update 26#Hotfix 26.1.1](https://wiki.warframe.com/w/Update_26#Hotfix_26.1.1) | [forum](https://forums.warframe.com/topic/1145002-rising-tide-hotfix-2611/) | no |
| 1096 | 2019-11-25 | Hotfix 26.1.2 | [Update 26#Hotfix 26.1.2](https://wiki.warframe.com/w/Update_26#Hotfix_26.1.2) | [forum](https://forums.warframe.com/topic/1146388-rising-tide-hotfix-2612/) | no |
| 1097 | 2019-11-26 | Hotfix 26.1.3 | [Update 26#Hotfix 26.1.3](https://wiki.warframe.com/w/Update_26#Hotfix_26.1.3) | [forum](https://forums.warframe.com/topic/1146782-rising-tide-hotfix-2613/) | yes |
| 1098 | 2019-12-13 | Update 27.0 | [Update 27#Update 27.0](https://wiki.warframe.com/w/Update_27#Update_27.0) | [forum](https://forums.warframe.com/topic/1151428-empyrean-update-27/) | yes |
| 1099 | 2019-12-13 | Hotfix 27.0.1 | [Update 27#Hotfix 27.0.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.1) | [forum](https://forums.warframe.com/topic/1151534-empyrean-hotfix-2701/) | no |
| 1100 | 2019-12-13 | Hotfix 27.0.2 | [Update 27#Hotfix 27.0.2](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.2) | [forum](https://forums.warframe.com/topic/1151964-empyrean-hotfix-2702/) | no |
| 1101 | 2019-12-16 | Hotfix 27.0.3 | [Update 27#Hotfix 27.0.3](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.3) | [forum](https://forums.warframe.com/topic/1153336-empyrean-hotfix-2703/) | yes |
| 1102 | 2019-12-17 | Hotfix 27.0.4 | [Update 27#Hotfix 27.0.4](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.4) | [forum](https://forums.warframe.com/topic/1154021-empyrean-ivara-prime-2704/) | no |
| 1103 | 2019-12-17 | Hotfix 27.0.5 | [Update 27#Hotfix 27.0.5](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.5) | [forum](https://forums.warframe.com/topic/1154134-empyrean-ivara-prime-2705/) | no |
| 1104 | 2019-12-18 | Hotfix 27.0.6 | [Update 27#Hotfix 27.0.6](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.6) | [forum](https://forums.warframe.com/topic/1154608-empyrean-ivara-prime-27061/) | no |
| 1105 | 2019-12-18 | Hotfix 27.0.6.1 | [Update 27#Hotfix 27.0.6.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.6.1) | [forum](https://forums.warframe.com/topic/1154608-empyrean-ivara-prime-27061/) | no |
| 1106 | 2019-12-20 | Hotfix 27.0.7 | [Update 27#Hotfix 27.0.7](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.7) | [forum](https://forums.warframe.com/topic/1155166-empyrean-ivara-prime-2707/) | no |
| 1107 | 2019-12-21 | Hotfix 27.0.8 | [Update 27#Hotfix 27.0.8](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.8) | [forum](https://forums.warframe.com/topic/1155657-empyrean-ivara-prime-2708/) | no |
| 1108 | 2020-01-09 | Hotfix 27.0.9 | [Update 27#Hotfix 27.0.9](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.9) | [forum](https://forums.warframe.com/topic/1160497-empyrean-ivara-prime-2709/) | yes |
| 1109 | 2020-01-11 | Hotfix 27.0.10 | [Update 27#Hotfix 27.0.10](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.10) | [forum](https://forums.warframe.com/topic/1160887-empyrean-ivara-prime-27010/) | yes |
| 1110 | 2020-01-16 | Hotfix 27.0.11 | [Update 27#Hotfix 27.0.11](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.11) | [forum](https://forums.warframe.com/topic/1162207-empyrean-ivara-prime-27011-270113/) | no |
| 1111 | 2020-01-16 | Hotfix 27.0.11.1 | [Update 27#Hotfix 27.0.11.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.11.1) | [forum](https://forums.warframe.com/topic/1162207-empyrean-ivara-prime-27011-270113/) | no |
| 1112 | 2020-01-16 | Hotfix 27.0.11.2 | [Update 27#Hotfix 27.0.11.2](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.11.2) | [forum](https://forums.warframe.com/topic/1162207-empyrean-ivara-prime-27011-270113/) | no |
| 1113 | 2020-01-16 | Hotfix 27.0.11.3 | [Update 27#Hotfix 27.0.11.3](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.11.3) | [forum](https://forums.warframe.com/topic/1162207-empyrean-ivara-prime-27011-270113/) | no |
| 1114 | 2020-01-23 | Hotfix 27.0.12 | [Update 27#Hotfix 27.0.12](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.12) | [forum](https://forums.warframe.com/topic/1163746-empyrean-ivara-prime-27012-270121/) | yes |
| 1115 | 2020-01-23 | Hotfix 27.0.12.1 | [Update 27#Hotfix 27.0.12.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.0.12.1) | [forum](https://forums.warframe.com/topic/1163746-empyrean-ivara-prime-27012-270121/) | no |
| 1116 | 2020-02-04 | Update 27.1 | [Update 27#Update 27.1](https://wiki.warframe.com/w/Update_27#Update_27.1) | [forum](https://forums.warframe.com/topic/1166021-empyrean-kuva-lich-changes-2710-27101/) | yes |
| 1117 | 2020-02-04 | Hotfix 27.1.0.1 | [Update 27#Hotfix 27.1.0.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.1.0.1) | [forum](https://forums.warframe.com/topic/1166021-empyrean-kuva-lich-changes-2710-27101/) | no |
| 1118 | 2020-02-11 | Hotfix 27.1.1 | [Update 27#Hotfix 27.1.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.1.1) | [forum](https://forums.warframe.com/topic/1167915-empyrean-prime-vault-2711/) | no |
| 1119 | 2020-02-18 | Hotfix 27.1.2 | [Update 27#Hotfix 27.1.2](https://wiki.warframe.com/w/Update_27#Hotfix_27.1.2) | [forum](https://forums.warframe.com/topic/1169441-empyrean-prime-vault-2712/) | no |
| 1120 | 2020-03-05 | Update 27.2 | [Update 27#Update 27.2](https://wiki.warframe.com/w/Update_27#Update_27.2) | [forum](https://forums.warframe.com/topic/1172454-warframe-revised-update-2720/) | yes |
| 1121 | 2020-03-05 | Hotfix 27.2.1 | [Update 27#Hotfix 27.2.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.2.1) | [forum](https://forums.warframe.com/topic/1172684-warframe-revised-hotfix-2721/) | yes |
| 1122 | 2020-03-06 | Hotfix 27.2.2 | [Update 27#Hotfix 27.2.2](https://wiki.warframe.com/w/Update_27#Hotfix_27.2.2) | [forum](https://forums.warframe.com/topic/1173118-warframe-revised-hotfix-2722/) | yes |
| 1123 | 2020-03-24 | Update 27.3 | [Update 27#Update 27.3](https://wiki.warframe.com/w/Update_27#Update_27.3) | [forum](https://forums.warframe.com/topic/1178095-operation-scarlet-spear-2730/) | yes |
| 1124 | 2020-03-24 | Hotfix 27.3.1 | [Update 27#Hotfix 27.3.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.1) | [forum](https://forums.warframe.com/topic/1178166-operation-scarlet-spear-hotfix-2731/) | no |
| 1125 | 2020-03-24 | Hotfix 27.3.2 | [Update 27#Hotfix 27.3.2](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.2) | [forum](https://forums.warframe.com/topic/1178343-operation-scarlet-spear-hotfix-2732/) | no |
| 1126 | 2020-03-25 | Hotfix 27.3.3 | [Update 27#Hotfix 27.3.3](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.3) | [forum](https://forums.warframe.com/topic/1178728-operation-scarlet-spear-hotfix-2733/) | no |
| 1127 | 2020-03-26 | Hotfix 27.3.4 | [Update 27#Hotfix 27.3.4](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.4) | [forum](https://forums.warframe.com/topic/1179144-operation-scarlet-spear-hotfix-2734/) | no |
| 1128 | 2020-03-27 | Hotfix 27.3.5 | [Update 27#Hotfix 27.3.5](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.5) | [forum](https://forums.warframe.com/topic/1179539-operation-scarlet-spear-hotfix-2735/) | no |
| 1129 | 2020-03-31 | Hotfix 27.3.6 | [Update 27#Hotfix 27.3.6](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.6) | [forum](https://forums.warframe.com/topic/1180787-operation-scarlet-spear-titania-prime-2736/) | yes |
| 1130 | 2020-03-31 | Hotfix 27.3.7 | [Update 27#Hotfix 27.3.7](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.7) | [forum](https://forums.warframe.com/topic/1180847-operation-scarlet-spear-titania-prime-2737/) | no |
| 1131 | 2020-04-02 | Hotfix 27.3.8 | [Update 27#Hotfix 27.3.8](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.8) | [forum](https://forums.warframe.com/topic/1181462-operation-scarlet-spear-tennogen-2738-27381-27382/) | no |
| 1132 | 2020-04-02 | Hotfix 27.3.8.1 | [Update 27#Hotfix 27.3.8.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.8.1) | [forum](https://forums.warframe.com/topic/1181462-operation-scarlet-spear-tennogen-2738-27381-27382/) | no |
| 1133 | 2020-04-03 | Hotfix 27.3.8.2 | [Update 27#Hotfix 27.3.8.2](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.8.2) | [forum](https://forums.warframe.com/topic/1181462-operation-scarlet-spear-tennogen-2738-27381-27382/) | no |
| 1134 | 2020-04-07 | Hotfix 27.3.9 | [Update 27#Hotfix 27.3.9](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.9) | [forum](https://forums.warframe.com/topic/1182949-scarlet-spear-tennogen-2739/) | yes |
| 1135 | 2020-04-08 | Hotfix 27.3.10 | [Update 27#Hotfix 27.3.10](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.10) | [forum](https://forums.warframe.com/topic/1183272-scarlet-spear-tennogen-27310/) | no |
| 1136 | 2020-04-09 | Hotfix 27.3.11 | [Update 27#Hotfix 27.3.11](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.11) | [forum](https://forums.warframe.com/topic/1183684-scarlet-spear-27311/) | no |
| 1137 | 2020-04-14 | Hotfix 27.3.12 | [Update 27#Hotfix 27.3.12](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.12) | [forum](https://forums.warframe.com/topic/1185014-scarlet-spear-27312/) | no |
| 1138 | 2020-04-14 | Hotfix 27.3.13 | [Update 27#Hotfix 27.3.13](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.13) | [forum](https://forums.warframe.com/topic/1185141-scarlet-spear-27313/) | no |
| 1139 | 2020-04-15 | Hotfix 27.3.14 | [Update 27#Hotfix 27.3.14](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.14) | [forum](https://forums.warframe.com/topic/1185406-scarlet-spear-27314/) | no |
| 1140 | 2020-04-17 | Hotfix 27.3.15 | [Update 27#Hotfix 27.3.15](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.15) | [forum](https://forums.warframe.com/topic/1185940-scarlet-spear-27315-273151/) | no |
| 1141 | 2020-04-17 | Hotfix 27.3.15.1 | [Update 27#Hotfix 27.3.15.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.15.1) | [forum](https://forums.warframe.com/topic/1185940-scarlet-spear-27315-273151/) | no |
| 1142 | 2020-04-22 | Hotfix 27.3.16 | [Update 27#Hotfix 27.3.16](https://wiki.warframe.com/w/Update_27#Hotfix_27.3.16) | [forum](https://forums.warframe.com/topic/1187202-scarlet-spear-27316/) | yes |
| 1143 | 2020-05-01 | Update 27.4 | [Update 27#Update 27.4](https://wiki.warframe.com/w/Update_27#Update_27.4) | [forum](https://forums.warframe.com/topic/1189247-warframe-revised-railjack-revisited-part-1-update-274/) | yes |
| 1144 | 2020-05-01 | Hotfix 27.4.1 | [Update 27#Hotfix 27.4.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.4.1) | [forum](https://forums.warframe.com/topic/1189425-warframe-revised-railjack-revisited-part-1-hotfix-2741/) | yes |
| 1145 | 2020-05-04 | Hotfix 27.4.2 | [Update 27#Hotfix 27.4.2](https://wiki.warframe.com/w/Update_27#Hotfix_27.4.2) | [forum](https://forums.warframe.com/topic/1190432-warframe-revised-railjack-revisited-part-1-hotfix-2742/) | yes |
| 1146 | 2020-05-05 | Hotfix 27.4.3 | [Update 27#Hotfix 27.4.3](https://wiki.warframe.com/w/Update_27#Hotfix_27.4.3) | [forum](https://forums.warframe.com/topic/1190778-warframe-revised-railjack-revisited-part-1-hotfix-2743/) | no |
| 1147 | 2020-05-07 | Hotfix 27.4.4 | [Update 27#Hotfix 27.4.4](https://wiki.warframe.com/w/Update_27#Hotfix_27.4.4) | [forum](https://forums.warframe.com/topic/1191283-warframe-revised-railjack-revisited-part-1-hotfix-2744/) | yes |
| 1148 | 2020-05-12 | Update 27.5.0 | [Update 27#Update 27.5.0](https://wiki.warframe.com/w/Update_27#Update_27.5.0) | [forum](https://forums.warframe.com/topic/1192415-nightwave-series-3-glassmaker-update-2750/) | yes |
| 1149 | 2020-05-12 | Hotfix 27.5.1 | [Update 27#Hotfix 27.5.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.5.1) | [forum](https://forums.warframe.com/topic/1192506-nightwave-series-3-glassmaker-hotfix-2751/) | no |
| 1150 | 2020-05-13 | Hotfix 27.5.2 | [Update 27#Hotfix 27.5.2](https://wiki.warframe.com/w/Update_27#Hotfix_27.5.2) | [forum](https://forums.warframe.com/topic/1192961-nightwave-series-3-glassmaker-hotfix-2752/) | no |
| 1151 | 2020-05-15 | Hotfix 27.5.3 | [Update 27#Hotfix 27.5.3](https://wiki.warframe.com/w/Update_27#Hotfix_27.5.3) | [forum](https://forums.warframe.com/topic/1193593-nightwave-series-3-glassmaker-hotfix-2753/) | no |
| 1152 | 2020-05-20 | Hotfix 27.5.4 | [Update 27#Hotfix 27.5.4](https://wiki.warframe.com/w/Update_27#Hotfix_27.5.4) | [forum](https://forums.warframe.com/topic/1194906-nightwave-series-3-glassmaker-hotfix-2754/) | yes |
| 1153 | 2020-05-21 | Hotfix 27.5.5 | [Update 27#Hotfix 27.5.5](https://wiki.warframe.com/w/Update_27#Hotfix_27.5.5) | [forum](https://forums.warframe.com/topic/1195171-nightwave-series-3-glassmaker-hotfix-2755/) | yes |
| 1154 | 2020-05-26 | Hotfix 27.5.6 | [Update 27#Hotfix 27.5.6](https://wiki.warframe.com/w/Update_27#Hotfix_27.5.6) | [forum](https://forums.warframe.com/topic/1196415-prime-vault-hotfix-2756-27561/) | no |
| 1155 | 2020-05-27 | Hotfix 27.5.6.1 | [Update 27#Hotfix 27.5.6.1](https://wiki.warframe.com/w/Update_27#Hotfix_27.5.6.1) | [forum](https://forums.warframe.com/topic/1196415-prime-vault-hotfix-2756-27561/) | no |
| 1156 | 2020-06-11 | Update 28.0 | [Update 28#Update 28.0](https://wiki.warframe.com/w/Update_28#Update_28.0) | [forum](https://forums.warframe.com/topic/1199557-update-28-the-deadlock-protocol/) | yes |
| 1157 | 2020-06-11 | Hotfix 28.0.1 | [Update 28#Hotfix 28.0.1](https://wiki.warframe.com/w/Update_28#Hotfix_28.0.1) | [forum](https://forums.warframe.com/topic/1199617-the-deadlock-protocol-hotfix-2801/) | no |
| 1158 | 2020-06-11 | Hotfix 28.0.2 | [Update 28#Hotfix 28.0.2](https://wiki.warframe.com/w/Update_28#Hotfix_28.0.2) | [forum](https://forums.warframe.com/topic/1199763-the-deadlock-protocol-hotfix-2802/) | no |
| 1159 | 2020-06-12 | Hotfix 28.0.3 | [Update 28#Hotfix 28.0.3](https://wiki.warframe.com/w/Update_28#Hotfix_28.0.3) | [forum](https://forums.warframe.com/topic/1200099-the-deadlock-protocol-hotfix-2803/) | yes |
| 1160 | 2020-06-12 | Hotfix 28.0.4 | [Update 28#Hotfix 28.0.4](https://wiki.warframe.com/w/Update_28#Hotfix_28.0.4) | [forum](https://forums.warframe.com/topic/1200134-the-deadlock-protocol-hotfix-2804/) | yes |
| 1161 | 2020-06-17 | Hotfix 28.0.5 | [Update 28#Hotfix 28.0.5](https://wiki.warframe.com/w/Update_28#Hotfix_28.0.5) | [forum](https://forums.warframe.com/topic/1201526-the-deadlock-protocol-hotfix-2805/) | yes |
| 1162 | 2020-06-24 | Hotfix 28.0.6 | [Update 28#Hotfix 28.0.6](https://wiki.warframe.com/w/Update_28#Hotfix_28.0.6) | [forum](https://forums.warframe.com/topic/1203007-the-deadlock-protocol-hotfix-2806-28061/) | yes |
| 1163 | 2020-06-24 | Hotfix 28.0.6.1 | [Update 28#Hotfix 28.0.6.1](https://wiki.warframe.com/w/Update_28#Hotfix_28.0.6.1) | [forum](https://forums.warframe.com/topic/1203007-the-deadlock-protocol-hotfix-2806-28061/) | no |
| 1164 | 2020-06-25 | Hotfix 28.0.7 | [Update 28#Hotfix 28.0.7](https://wiki.warframe.com/w/Update_28#Hotfix_28.0.7) | [forum](https://forums.warframe.com/topic/1203240-the-deadlock-protocol-hotfix-2807/) | no |
| 1165 | 2020-07-08 | Update 28.1 | [Update 28#Update 28.1](https://wiki.warframe.com/w/Update_28#Update_28.1) | [forum](https://forums.warframe.com/topic/1205630-the-steel-path-update-2810/) | yes |
| 1166 | 2020-07-09 | Hotfix 28.1.1 | [Update 28#Hotfix 28.1.1](https://wiki.warframe.com/w/Update_28#Hotfix_28.1.1) | [forum](https://forums.warframe.com/topic/1205966-the-steel-path-hotfix-2811/) | no |
| 1167 | 2020-07-14 | Update 28.2 | [Update 28#Update 28.2](https://wiki.warframe.com/w/Update_28#Update_28.2) | [forum](https://forums.warframe.com/topic/1207002-the-steel-path-inaros-prime-2820-28201/) | yes |
| 1168 | 2020-07-14 | Hotfix 28.2.0.1 | [Update 28#Hotfix 28.2.0.1](https://wiki.warframe.com/w/Update_28#Hotfix_28.2.0.1) | [forum](https://forums.warframe.com/topic/1207002-the-steel-path-inaros-prime-2820-28201/) | no |
| 1169 | 2020-08-01 | Hotfix 28.2.1 | [Update 28#Hotfix 28.2.1](https://wiki.warframe.com/w/Update_28#Hotfix_28.2.1) | [forum](https://forums.warframe.com/topic/1209933-the-steel-path-inaros-prime-2821/) | no |
| 1170 | 2020-08-12 | Update 28.3 | [Update 28#Update 28.3](https://wiki.warframe.com/w/Update_28#Update_28.3) | [forum](https://forums.warframe.com/topic/1212935-derelict-shift-update-2830/) | yes |
| 1171 | 2020-08-12 | Hotfix 28.3.1 | [Update 28#Hotfix 28.3.1](https://wiki.warframe.com/w/Update_28#Hotfix_28.3.1) | [forum](https://forums.warframe.com/topic/1213044-derelict-shift-hotfix-2831/) | no |
| 1172 | 2020-08-12 | Hotfix 28.3.2 | [Update 28#Hotfix 28.3.2](https://wiki.warframe.com/w/Update_28#Hotfix_28.3.2) | [forum](https://forums.warframe.com/topic/1213180-derelict-shift-hotfix-2832/) | no |
| 1173 | 2020-08-13 | Hotfix 28.3.3 | [Update 28#Hotfix 28.3.3](https://wiki.warframe.com/w/Update_28#Hotfix_28.3.3) | [forum](https://forums.warframe.com/topic/1213570-derelict-shift-hotfix-2833/) | no |
| 1174 | 2020-08-25 | Update 29.0 | [Update 29](https://wiki.warframe.com/w/Update_29) | [forum](https://forums.warframe.com/topic/1216407-heart-of-deimos-update-29/) | yes |
| 1175 | 2020-08-25 | Hotfix 29.0.1 | [Update 29#Hotfix 29.0.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.0.1) | [forum](https://forums.warframe.com/topic/1216573-heart-of-deimos-hotfix-2901/) | no |
| 1176 | 2020-08-26 | Hotfix 29.0.3 | [Update 29#Hotfix 29.0.3](https://wiki.warframe.com/w/Update_29#Hotfix_29.0.3) | [forum](https://forums.warframe.com/topic/1217375-heart-of-deimos-hotfix-2903/) | no |
| 1177 | 2020-08-26 | Hotfix 29.0.2 | [Update 29#Hotfix 29.0.2](https://wiki.warframe.com/w/Update_29#Hotfix_29.0.2) | [forum](https://forums.warframe.com/topic/1217239-heart-of-deimos-hotfix-2902/) | yes |
| 1178 | 2020-08-27 | Hotfix 29.0.4 | [Update 29#Hotfix 29.0.4](https://wiki.warframe.com/w/Update_29#Hotfix_29.0.4) | [forum](https://forums.warframe.com/topic/1218017-heart-of-deimos-hotfix-2904/) | no |
| 1179 | 2020-08-28 | Hotfix 29.0.5 | [Update 29#Hotfix 29.0.5](https://wiki.warframe.com/w/Update_29#Hotfix_29.0.5) | [forum](https://forums.warframe.com/topic/1218594-heart-of-deimos-hotfix-2905/) | no |
| 1180 | 2020-09-01 | Hotfix 29.0.6 | [Update 29#Hotfix 29.0.6](https://wiki.warframe.com/w/Update_29#Hotfix_29.0.6) | [forum](https://forums.warframe.com/topic/1220813-heart-of-deimos-hotfix-2906/) | yes |
| 1181 | 2020-09-03 | Hotfix 29.0.7 | [Update 29#Hotfix 29.0.7](https://wiki.warframe.com/w/Update_29#Hotfix_29.0.7) | [forum](https://forums.warframe.com/topic/1221646-heart-of-deimos-hotfix-2907/) | yes |
| 1182 | 2020-09-10 | Hotfix 29.0.8 | [Update 29#Hotfix 29.0.8](https://wiki.warframe.com/w/Update_29#Hotfix_29.0.8) | [forum](https://forums.warframe.com/topic/1224002-heart-of-deimos-hotfix-2908-29081/) | yes |
| 1183 | 2020-09-10 | Hotfix 29.0.8.1 | [Update 29#Hotfix 29.0.8.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.0.8.1) | [forum](https://forums.warframe.com/topic/1224002-heart-of-deimos-hotfix-2908/) | no |
| 1184 | 2020-09-17 | Update 29.1 | [Update 29#Update 29.1](https://wiki.warframe.com/w/Update_29#Update_29.1) | [forum](https://forums.warframe.com/topic/1225874-heart-of-deimos-update-2910/) | yes |
| 1185 | 2020-09-18 | Hotfix 29.1.1 | [Update 29#Hotfix 29.1.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.1.1) | [forum](https://forums.warframe.com/topic/1226276-heart-of-deimos-hotfix-2911/) | yes |
| 1186 | 2020-09-22 | Hotfix 29.1.2 | [Update 29#Hotfix 29.1.2](https://wiki.warframe.com/w/Update_29#Hotfix_29.1.2) | [forum](https://forums.warframe.com/topic/1227236-heart-of-deimos-hotfix-2912-hotfix-29121/) | yes |
| 1187 | 2020-09-22 | Hotfix 29.1.2.1 | [Update 29#Hotfix 29.1.2.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.1.2.1) | [forum](https://forums.warframe.com/topic/1227236-heart-of-deimos-hotfix-2912-hotfix-29121/) | no |
| 1188 | 2020-09-29 | Update 29.2 | [Update 29#Update 29.2](https://wiki.warframe.com/w/Update_29#Update_29.2) | [forum](https://forums.warframe.com/topic/1228676-heart-of-deimos-prime-vault-2920/) | yes |
| 1189 | 2020-10-01 | Hotfix 29.2.1 | [Update 29#Hotfix 29.2.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.2.1) | [forum](https://forums.warframe.com/topic/1229060-heart-of-deimos-tennogen-2921/) | yes |
| 1190 | 2020-10-06 | Hotfix 29.2.2 | [Update 29#Hotfix 29.2.2](https://wiki.warframe.com/w/Update_29#Hotfix_29.2.2) | [forum](https://forums.warframe.com/topic/1229890-heart-of-deimos-hotfix-2922/) | no |
| 1191 | 2020-10-08 | Hotfix 29.2.3 | [Update 29#Hotfix 29.2.3](https://wiki.warframe.com/w/Update_29#Hotfix_29.2.3) | [forum](https://forums.warframe.com/topic/1230227-heart-of-deimos-hotfix-2923/) | no |
| 1192 | 2020-10-15 | Hotfix 29.2.4 | [Update 29#Hotfix 29.2.4](https://wiki.warframe.com/w/Update_29#Hotfix_29.2.4) | [forum](https://forums.warframe.com/topic/1231382-heart-of-deimos-hotfix-2924-nights-of-naberus/) | yes |
| 1193 | 2020-10-27 | Update 29.3 | [Update 29#Update 29.3](https://wiki.warframe.com/w/Update_29#Update_29.3) | [forum](https://forums.warframe.com/topic/1232841-heart-of-deimos-nezha-prime-2930-29301/) | no |
| 1194 | 2020-10-27 | Hotfix 29.3.0.1 | [Update 29#Hotfix 29.3.0.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.3.0.1) | [forum](https://forums.warframe.com/topic/1232841-heart-of-deimos-nezha-prime-2930-29301/) | no |
| 1195 | 2020-11-04 | Hotfix 29.3.1 | [Update 29#Hotfix 29.3.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.3.1) | [forum](https://forums.warframe.com/topic/1234193-heart-of-deimos-tennogen-2931/) | no |
| 1196 | 2020-11-05 | Hotfix 29.3.2 | [Update 29#Hotfix 29.3.2](https://wiki.warframe.com/w/Update_29#Hotfix_29.3.2) | [forum](https://forums.warframe.com/topic/1234372-heart-of-deimos-tennogen-2932/) | yes |
| 1197 | 2020-11-19 | Update 29.5 | [Update 29#Update 29.5](https://wiki.warframe.com/w/Update_29#Update_29.5) | [forum](https://forums.warframe.com/topic/1236257-update-295-deimos-arcana/) | yes |
| 1198 | 2020-11-19 | Hotfix 29.5.1 | [Update 29#Hotfix 29.5.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.5.1) | [forum](https://forums.warframe.com/topic/1236297-deimos-arcana-hotfix-2951/) | no |
| 1199 | 2020-11-20 | Hotfix 29.5.2 | [Update 29#Hotfix 29.5.2](https://wiki.warframe.com/w/Update_29#Hotfix_29.5.2) | [forum](https://forums.warframe.com/topic/1236646-deimos-arcana-hotfix-2952/) | yes |
| 1200 | 2020-11-23 | Hotfix 29.5.3 | [Update 29#Hotfix 29.5.3](https://wiki.warframe.com/w/Update_29#Hotfix_29.5.3) | [forum](https://forums.warframe.com/topic/1237408-deimos-arcana-hotfix-2953/) | yes |
| 1201 | 2020-11-25 | Hotfix 29.5.4 | [Update 29#Hotfix 29.5.4](https://wiki.warframe.com/w/Update_29#Hotfix_29.5.4) | [forum](https://forums.warframe.com/topic/1237744-deimos-arcana-hotfix-2954/) | yes |
| 1202 | 2020-11-27 | Hotfix 29.5.5 | [Update 29#Hotfix 29.5.5](https://wiki.warframe.com/w/Update_29#Hotfix_29.5.5) | [forum](https://forums.warframe.com/topic/1238119-deimos-arcana-hotfix-2955-29551/) | yes |
| 1203 | 2020-11-27 | Hotfix 29.5.5.1 | [Update 29#Hotfix 29.5.5.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.5.5.1) | [forum](https://forums.warframe.com/topic/1238119-deimos-arcana-hotfix-2955-29551/) | no |
| 1204 | 2020-12-01 | Hotfix 29.5.6 | [Update 29#Hotfix 29.5.6](https://wiki.warframe.com/w/Update_29#Hotfix_29.5.6) | [forum](https://forums.warframe.com/topic/1238756-deimos-arcana-hotfix-2956/) | yes |
| 1205 | 2020-12-10 | Hotfix 29.5.7 | [Update 29#Hotfix 29.5.7](https://wiki.warframe.com/w/Update_29#Hotfix_29.5.7) | [forum](https://forums.warframe.com/topic/1239954-deimos-arcana-hotfix-2957/) | yes |
| 1206 | 2020-12-11 | Hotfix 29.5.8 | [Update 29#Hotfix 29.5.8](https://wiki.warframe.com/w/Update_29#Hotfix_29.5.8) | [forum](https://forums.warframe.com/topic/1240154-hotfix-2958/) | no |
| 1207 | 2020-12-15 | Hotfix 29.5.9 | [Update 29#Hotfix 29.5.9](https://wiki.warframe.com/w/Update_29#Hotfix_29.5.9) | [forum](https://forums.warframe.com/topic/1240704-deimos-arcana-prime-vault-2959/) | no |
| 1208 | 2020-12-18 | Update 29.6 | [Update 29#Update 29.6](https://wiki.warframe.com/w/Update_29#Update_29.6) | [forum](https://forums.warframe.com/topic/1241202-update-2960-orphix-venom/) | yes |
| 1209 | 2020-12-18 | Hotfix 29.6.1 | [Update 29#Hotfix 29.6.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.6.1) | [forum](https://forums.warframe.com/topic/1241287-orphix-venom-hotfix-2961/) | no |
| 1210 | 2020-12-22 | Hotfix 29.6.2 | [Update 29#Hotfix 29.6.2](https://wiki.warframe.com/w/Update_29#Hotfix_29.6.2) | [forum](https://forums.warframe.com/topic/1242046-orphix-venom-hotfix-2962/) | no |
| 1211 | 2020-12-22 | Hotfix 29.6.3 | [Update 29#Hotfix 29.6.3](https://wiki.warframe.com/w/Update_29#Hotfix_29.6.3) | [forum](https://forums.warframe.com/topic/1242116-orphix-venom-hotfix-2963/) | no |
| 1212 | 2021-01-06 | Hotfix 29.6.4 | [Update 29#Hotfix 29.6.4](https://wiki.warframe.com/w/Update_29#Hotfix_29.6.4) | [forum](https://forums.warframe.com/topic/1244110-orphix-venom-hotfix-2964/) | yes |
| 1213 | 2021-01-09 | Hotfix 29.6.5 | [Update 29#Hotfix 29.6.5](https://wiki.warframe.com/w/Update_29#Hotfix_29.6.5) | [forum](https://forums.warframe.com/topic/1244435-orphix-venom-hotfix-2965/) | no |
| 1214 | 2021-01-12 | Hotfix 29.6.6 | [Update 29#Hotfix 29.6.6](https://wiki.warframe.com/w/Update_29#Hotfix_29.6.6) | [forum](https://forums.warframe.com/topic/1244885-orphix-venom-hotfix-2966/) | no |
| 1215 | 2021-01-13 | Hotfix 29.6.7 | [Update 29#Hotfix 29.6.7](https://wiki.warframe.com/w/Update_29#Hotfix_29.6.7) | [forum](https://forums.warframe.com/topic/1245021-orphix-venom-hotfix-2967-29671/) | no |
| 1216 | 2021-01-14 | Hotfix 29.6.7.1 | [Update 29#Hotfix 29.6.7.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.6.7.1) | [forum](https://forums.warframe.com/topic/1245021-orphix-venom-hotfix-2967-29671/) | no (no notes) |
| 1217 | 2021-01-25 | Hotfix 29.6.8 | [Update 29#Hotfix 29.6.8](https://wiki.warframe.com/w/Update_29#Hotfix_29.6.8) | [forum](https://forums.warframe.com/topic/1246499-orphix-venom-hotfix-2968-29681/) | no |
| 1218 | 2021-01-25 | Hotfix 29.6.8.1 | [Update 29#Hotfix 29.6.8.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.6.8.1) | [forum](https://forums.warframe.com/topic/1246499-orphix-venom-hotfix-2968-29681/) | no |
| 1219 | 2021-01-28 | Hotfix 29.6.9 | [Update 29#Hotfix 29.6.9](https://wiki.warframe.com/w/Update_29#Hotfix_29.6.9) | [forum](https://forums.warframe.com/topic/1246989-orphix-venom-hotfix-2969/) | no |
| 1220 | 2021-02-01 | Update 29.7 | [Update 29#Update 29.7](https://wiki.warframe.com/w/Update_29#Update_29.7) | [forum](https://forums.warframe.com/topic/1247625-nightwave-intermission-iii-update-2970/) | no |
| 1221 | 2021-02-11 | Update 29.8 | [Update 29#Update 29.8](https://wiki.warframe.com/w/Update_29#Update_29.8) | [forum](https://forums.warframe.com/topic/1248934-star-days-update-2980/) | yes |
| 1222 | 2021-02-18 | Hotfix 29.8.1 | [Update 29#Hotfix 29.8.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.8.1) | [forum](https://forums.warframe.com/topic/1249855-star-days-hotfix-2981/) | no |
| 1223 | 2021-02-23 | Update 29.9 | [Update 29#Update 29.9](https://wiki.warframe.com/w/Update_29#Update_29.9) | [forum](https://forums.warframe.com/topic/1250473-octavia-prime-update-2990/) | no |
| 1224 | 2021-02-24 | Hotfix 29.9.1 | [Update 29#Hotfix 29.9.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.9.1) | [forum](https://forums.warframe.com/topic/1250638-octavia-prime-hotfix-2991/) | no |
| 1225 | 2021-03-19 | Update 29.10 | [Update 29#Update 29.10](https://wiki.warframe.com/w/Update_29#Update_29.10) | [forum](https://forums.warframe.com/topic/1253565-update-29100-corpus-proxima-the-new-railjack/) | yes |
| 1226 | 2021-03-19 | Hotfix 29.10.1 | [Update 29#Hotfix 29.10.1](https://wiki.warframe.com/w/Update_29#Hotfix_29.10.1) | [forum](https://forums.warframe.com/topic/1253744-corpus-proxima-the-new-railjack-hotfix-29101%C2%A0/) | no |
| 1227 | 2021-03-19 | Hotfix 29.10.2 | [Update 29#Hotfix 29.10.2](https://wiki.warframe.com/w/Update_29#Hotfix_29.10.2) | [forum](https://forums.warframe.com/topic/1253850-corpus-proxima-the-new-railjack-hotfix-29102/) | yes |
| 1228 | 2021-03-23 | Hotfix 29.10.3 | [Update 29#Hotfix 29.10.3](https://wiki.warframe.com/w/Update_29#Hotfix_29.10.3) | [forum](https://forums.warframe.com/topic/1255179-corpus-proxima-the-new-railjack-hotfix-29103/) | no |
| 1229 | 2021-03-23 | Hotfix 29.10.4 | [Update 29#Hotfix 29.10.4](https://wiki.warframe.com/w/Update_29#Hotfix_29.10.4) | [forum](https://forums.warframe.com/topic/1255250-corpus-proxima-the-new-railjack-hotfix-29104%C2%A0/) | no |
| 1230 | 2021-03-24 | Hotfix 29.10.5 | [Update 29#Hotfix 29.10.5](https://wiki.warframe.com/w/Update_29#Hotfix_29.10.5) | [forum](https://forums.warframe.com/topic/1255521-corpus-proxima-the-new-railjack-hotfix-29105%C2%A0/) | no |
| 1231 | 2021-03-25 | Hotfix 29.10.6 | [Update 29#Hotfix 29.10.6](https://wiki.warframe.com/w/Update_29#Hotfix_29.10.6) | [forum](https://forums.warframe.com/topic/1255713-corpus-proxima-the-new-railjack-hotfix-29106/) | no |
| 1232 | 2021-03-26 | Hotfix 29.10.7 | [Update 29#Hotfix 29.10.7](https://wiki.warframe.com/w/Update_29#Hotfix_29.10.7) | [forum](https://forums.warframe.com/topic/1256039-corpus-proxima-the-new-railjack-hotfix-29107/) | no |
| 1233 | 2021-03-31 | Hotfix 29.10.8 | [Update 29#Hotfix 29.10.8](https://wiki.warframe.com/w/Update_29#Hotfix_29.10.8) | [forum](https://forums.warframe.com/topic/1256868-corpus-proxima-the-new-railjack-hotfix-29108/) | no |
| 1234 | 2021-04-01 | Hotfix 29.10.9 | [Update 29#Hotfix 29.10.9](https://wiki.warframe.com/w/Update_29#Hotfix_29.10.9) | [forum](https://forums.warframe.com/topic/1257043-corpus-proxima-the-new-railjack-hotfix-29109/) | no |
| 1235 | 2021-04-05 | Hotfix 29.10.10 | [Update 29#Hotfix 29.10.10](https://wiki.warframe.com/w/Update_29#Hotfix_29.10.10) | [forum](https://forums.warframe.com/topic/1257553-corpus-proxima-the-new-railjack-hotfix-291010/) | no |
| 1236 | 2021-04-13 | Update 30.0 | [Update 30](https://wiki.warframe.com/w/Update_30) | [forum](https://forums.warframe.com/topic/1258560-call-of-the-tempestarii-update-30/) | no |
| 1237 | 2021-04-13 | Hotfix 30.0.1 | [Update 30#Hotfix 30.0.1](https://wiki.warframe.com/w/Update_30#Hotfix_30.0.1) | [forum](https://forums.warframe.com/topic/1258654-call-of-the-tempestarii-hotfix-3001/) | no |
| 1238 | 2021-04-14 | Hotfix 30.0.2 | [Update 30#Hotfix 30.0.2](https://wiki.warframe.com/w/Update_30#Hotfix_30.0.2) | [forum](https://forums.warframe.com/topic/1258941-call-of-the-tempestarii-hotfix-3002/) | no |
| 1239 | 2021-04-15 | Hotfix 30.0.3 | [Update 30#Hotfix 30.0.3](https://wiki.warframe.com/w/Update_30#Hotfix_30.0.3) | [forum](https://forums.warframe.com/topic/1259228-call-of-the-tempestarii-hotfix-3003/) | no |
| 1240 | 2021-04-16 | Hotfix 30.0.4 | [Update 30#Hotfix 30.0.4](https://wiki.warframe.com/w/Update_30#Hotfix_30.0.4) | [forum](https://forums.warframe.com/topic/1259484-call-of-the-tempestarii-hotfix-3004/) | no |
| 1241 | 2021-04-16 | Hotfix 30.0.5 | [Update 30#Hotfix 30.0.5](https://wiki.warframe.com/w/Update_30#Hotfix_30.0.5) | [forum](https://forums.warframe.com/topic/1259551-call-of-the-tempestarii-hotfix-3005/) | no |
| 1242 | 2021-04-20 | Hotfix 30.0.6 | [Update 30#Hotfix 30.0.6](https://wiki.warframe.com/w/Update_30#Hotfix_30.0.6) | [forum](https://forums.warframe.com/topic/1260376-call-of-the-tempestarii-hotfix-3006/) | yes |
| 1243 | 2021-04-22 | Hotfix 30.0.7 | [Update 30#Hotfix 30.0.7](https://wiki.warframe.com/w/Update_30#Hotfix_30.0.7) | [forum](https://forums.warframe.com/topic/1260721-call-of-the-tempestarii-hotfix-3007/) | no |
| 1244 | 2021-04-27 | Hotfix 30.0.8 | [Update 30#Hotfix 30.0.8](https://wiki.warframe.com/w/Update_30#Hotfix_30.0.8) | [forum](https://forums.warframe.com/topic/1261452-call-of-the-tempestarii-prime-vault-hotfix-3008-30081/) | yes |
| 1245 | 2021-04-27 | Hotfix 30.0.8.1 | [Update 30#Hotfix 30.0.8.1](https://wiki.warframe.com/w/Update_30#Hotfix_30.0.8.1) | [forum](https://forums.warframe.com/topic/1261452-call-of-the-tempestarii-prime-vault-hotfix-3008-30081/) | no |
| 1246 | 2021-04-29 | Update 30.1 | [Update 30#Update 30.1](https://wiki.warframe.com/w/Update_30#Update_30.1) | [forum](https://forums.warframe.com/topic/1261802-call-of-the-tempestarii-tennogen-update-3010/) | no |
| 1247 | 2021-05-05 | Hotfix 30.1.1 | [Update 30#Hotfix 30.1.1](https://wiki.warframe.com/w/Update_30#Hotfix_30.1.1) | [forum](https://forums.warframe.com/topic/1262687-call-of-the-tempestarii-tennogen-hotfix-3011/) | yes |
| 1248 | 2021-05-12 | Update 30.2 | [Update 30#Update 30.2](https://wiki.warframe.com/w/Update_30#Update_30.2) | [forum](https://forums.warframe.com/topic/1263575-call-of-the-tempestarii-tennogen-update-3020/) | yes |
| 1249 | 2021-05-13 | Hotfix 30.2.1 | [Update 30#Hotfix 30.2.1](https://wiki.warframe.com/w/Update_30#Hotfix_30.2.1) | [forum](https://forums.warframe.com/topic/1263706-call-of-the-tempestarii-tennogen-hotfix-3021/) | no |
| 1250 | 2021-05-13 | Hotfix 30.2.2 | [Update 30#Hotfix 30.2.2](https://wiki.warframe.com/w/Update_30#Hotfix_30.2.2) | [forum](https://forums.warframe.com/topic/1263763-call-of-the-tempestarii-tennogen-hotfix-3022/) | no |
| 1251 | 2021-05-25 | Update 30.3 | [Update 30#Update 30.3](https://wiki.warframe.com/w/Update_30#Update_30.3) | [forum](https://forums.warframe.com/topic/1265162-gara-prime-update-3030/) | no |
| 1252 | 2021-05-25 | Hotfix 30.3.1 | [Update 30#Hotfix 30.3.1](https://wiki.warframe.com/w/Update_30#Hotfix_30.3.1) | [forum](https://forums.warframe.com/topic/1265229-gara-prime-hotfix-3031/) | no |
| 1253 | 2021-05-27 | Hotfix 30.3.2 | [Update 30#Hotfix 30.3.2](https://wiki.warframe.com/w/Update_30#Hotfix_30.3.2) | [forum](https://forums.warframe.com/topic/1265543-gara-prime-hotfix-3032/) | no |
| 1254 | 2021-05-28 | Hotfix 30.3.3 | [Update 30#Hotfix 30.3.3](https://wiki.warframe.com/w/Update_30#Hotfix_30.3.3) | [forum](https://forums.warframe.com/topic/1265693-gara-prime-hotfix-3033/) | no |
| 1255 | 2021-06-02 | Hotfix 30.3.4 | [Update 30#Hotfix 30.3.4](https://wiki.warframe.com/w/Update_30#Hotfix_30.3.4) | [forum](https://forums.warframe.com/topic/1266345-gara-prime-hotfix-3034/) | no |
| 1256 | 2021-06-10 | Hotfix 30.3.5 | [Update 30#Hotfix 30.3.5](https://wiki.warframe.com/w/Update_30#Hotfix_30.3.5) | [forum](https://forums.warframe.com/topic/1267287-gara-prime-hotfix-3035/) | no |
| 1257 | 2021-07-06 | Update 30.5 | [Update 30#Update 30.5](https://wiki.warframe.com/w/Update_30#Update_30.5) | [forum](https://forums.warframe.com/topic/1269749-update-305-sisters-of-parvos/) | yes |
| 1258 | 2021-07-06 | Hotfix 30.5.1 | [Update 30#Hotfix 30.5.1](https://wiki.warframe.com/w/Update_30#Hotfix_30.5.1) | [forum](https://forums.warframe.com/topic/1269937-sisters-of-parvos-hotfix-3051/) | yes |
| 1259 | 2021-07-07 | Hotfix 30.5.2 | [Update 30#Hotfix 30.5.2](https://wiki.warframe.com/w/Update_30#Hotfix_30.5.2) | [forum](https://forums.warframe.com/topic/1270347-sisters-of-parvos-hotfix-3052/) | yes |
| 1260 | 2021-07-09 | Hotfix 30.5.3 | [Update 30#Hotfix 30.5.3](https://wiki.warframe.com/w/Update_30#Hotfix_30.5.3) | [forum](https://forums.warframe.com/topic/1270868-sisters-of-parvos-hotfix-3053%C2%A0%C2%A0/) | yes |
| 1261 | 2021-07-17 | Hotfix 30.5.4 | [Update 30#Hotfix 30.5.4](https://wiki.warframe.com/w/Update_30#Hotfix_30.5.4) | [forum](https://forums.warframe.com/topic/1272505-sisters-of-parvos-hotfix-3054/) | yes |
| 1262 | 2021-07-29 | Hotfix 30.5.5 | [Update 30#Hotfix 30.5.5](https://wiki.warframe.com/w/Update_30#Hotfix_30.5.5) | [forum](https://forums.warframe.com/topic/1274960-sisters-of-parvos-hotfix-3055/) | yes |
| 1263 | 2021-08-04 | Update 30.6 | [Update 30#Update 30.6](https://wiki.warframe.com/w/Update_30#Update_30.6) | [forum](https://forums.warframe.com/topic/1275793-nightwave-nora%E2%80%99s-choice-update-3060/) | yes |
| 1264 | 2021-08-10 | Hotfix 30.6.1 | [Update 30#Hotfix 30.6.1](https://wiki.warframe.com/w/Update_30#Hotfix_30.6.1) | [forum](https://forums.warframe.com/topic/1276639-nightwave-prime-vault-hotfix-3061/) | yes |
| 1265 | 2021-09-08 | Update 30.7 | [Update 30#Update 30.7](https://wiki.warframe.com/w/Update_30#Update_30.7) | [forum](https://forums.warframe.com/topic/1279845-update-307-nidus-prime-plague-star/) | yes |
| 1266 | 2021-09-08 | Hotfix 30.7.1 | [Update 30#Hotfix 30.7.1](https://wiki.warframe.com/w/Update_30#Hotfix_30.7.1) | [forum](https://forums.warframe.com/topic/1279944-nidus-prime-plague-star-hotfix-3071-30711/) | no |
| 1267 | 2021-09-08 | Hotfix 30.7.1.1 | [Update 30#Hotfix 30.7.1.1](https://wiki.warframe.com/w/Update_30#Hotfix_30.7.1.1) | [forum](https://forums.warframe.com/topic/1279944-nidus-prime-plague-star-hotfix-3071-30711/) | no |
| 1268 | 2021-09-09 | Hotfix 30.7.2 | [Update 30#Hotfix 30.7.2](https://wiki.warframe.com/w/Update_30#Hotfix_30.7.2) | [forum](https://forums.warframe.com/topic/1280179-nidus-prime-plague-star-hotfix-3072%C2%A0%C2%A0/) | yes |
| 1269 | 2021-09-10 | Hotfix 30.7.3 | [Update 30#Hotfix 30.7.3](https://wiki.warframe.com/w/Update_30#Hotfix_30.7.3) | [forum](https://forums.warframe.com/topic/1280358-nidus-prime-plague-star-hotfix-3073/) | no |
| 1270 | 2021-09-14 | Hotfix 30.7.4 | [Update 30#Hotfix 30.7.4](https://wiki.warframe.com/w/Update_30#Hotfix_30.7.4) | [forum](https://forums.warframe.com/topic/1280915-nidus-prime-plague-star-hotfix-3074/) | no |
| 1271 | 2021-09-16 | Hotfix 30.7.5 | [Update 30#Hotfix 30.7.5](https://wiki.warframe.com/w/Update_30#Hotfix_30.7.5) | [forum](https://forums.warframe.com/topic/1281196-nidus-prime-plague-star-hotfix-3075/) | yes |
| 1272 | 2021-09-23 | Hotfix 30.7.6 | [Update 30#Hotfix 30.7.6](https://wiki.warframe.com/w/Update_30#Hotfix_30.7.6) | [forum](https://forums.warframe.com/topic/1281923-nidus-prime-plague-star-hotfix-3076/) | yes |
| 1273 | 2021-10-04 | Update 30.8 | [Update 30#Update 30.8](https://wiki.warframe.com/w/Update_30#Update_30.8) | [forum](https://forums.warframe.com/topic/1283036-nights-of-naberus-update-3080/) | yes |
| 1274 | 2021-10-06 | Hotfix 30.8.1 | [Update 30#Hotfix 30.8.1](https://wiki.warframe.com/w/Update_30#Hotfix_30.8.1) | [forum](https://forums.warframe.com/topic/1283279-nights-of-naberus-hotfix-3081/) | no |
| 1275 | 2021-10-13 | Hotfix 30.8.2 | [Update 30#Hotfix 30.8.2](https://wiki.warframe.com/w/Update_30#Hotfix_30.8.2) | [forum](https://forums.warframe.com/topic/1283941-nights-of-naberus-hotfix-3082/) | no |
| 1276 | 2021-10-18 | Hotfix 30.8.3 | [Update 30#Hotfix 30.8.3](https://wiki.warframe.com/w/Update_30#Hotfix_30.8.3) | [forum](https://forums.warframe.com/topic/1284343-nights-of-naberus-hotfix-3083/) | yes |
| 1277 | 2021-11-11 | Update 30.9 | [Update 30#Update 30.9](https://wiki.warframe.com/w/Update_30#Update_30.9) | [forum](https://forums.warframe.com/topic/1286070-update-3090-prime-resurgence/) | yes |
| 1278 | 2021-11-11 | Hotfix 30.9.1 | [Update 30#Hotfix 30.9.1](https://wiki.warframe.com/w/Update_30#Hotfix_30.9.1) | [forum](https://forums.warframe.com/topic/1286116-prime-resurgence-hotfix-3091%C2%A0/) | no |
| 1279 | 2021-11-11 | Hotfix 30.9.2 | [Update 30#Hotfix 30.9.2](https://wiki.warframe.com/w/Update_30#Hotfix_30.9.2) | [forum](https://forums.warframe.com/topic/1286170-prime-resurgence-hotfix-3092/) | no |
| 1280 | 2021-11-12 | Hotfix 30.9.3 | [Update 30#Hotfix 30.9.3](https://wiki.warframe.com/w/Update_30#Hotfix_30.9.3) | [forum](https://forums.warframe.com/topic/1286448-prime-resurgence-hotfix-3093/) | no |
| 1281 | 2021-11-16 | Hotfix 30.9.4 | [Update 30#Hotfix 30.9.4](https://wiki.warframe.com/w/Update_30#Hotfix_30.9.4) | [forum](https://forums.warframe.com/topic/1287160-prime-resurgence-hotfix-3094/) | no |
| 1282 | 2021-11-18 | Hotfix 30.9.5 | [Update 30#Hotfix 30.9.5](https://wiki.warframe.com/w/Update_30#Hotfix_30.9.5) | [forum](https://forums.warframe.com/topic/1287620-prime-resurgence-hotfix-3095%C2%A0%C2%A0/) | no |
| 1283 | 2021-12-15 | Update 31.0 | [Update 31#Update 31.0](https://wiki.warframe.com/w/Update_31#Update_31.0) | [forum](https://forums.warframe.com/topic/1290487-update-31-the-new-war/) | yes |
| 1284 | 2021-12-15 | Hotfix 31.0.1 | [Update 31#Hotfix 31.0.1](https://wiki.warframe.com/w/Update_31#Hotfix_31.0.1) | [forum](https://forums.warframe.com/topic/1290750-the-new-war-hotfix-3101%C2%A0%C2%A0/) | no |
| 1285 | 2021-12-16 | Hotfix 31.0.2 | [Update 31#Hotfix 31.0.2](https://wiki.warframe.com/w/Update_31#Hotfix_31.0.2) | [forum](https://forums.warframe.com/topic/1291010-the-new-war-hotfix-3102/) | no |
| 1286 | 2021-12-17 | Hotfix 31.0.3 | [Update 31#Hotfix 31.0.3](https://wiki.warframe.com/w/Update_31#Hotfix_31.0.3) | [forum](https://forums.warframe.com/topic/1292266-the-new-war-hotfix-3103/) | yes |
| 1287 | 2021-12-21 | Hotfix 31.0.4 | [Update 31#Hotfix 31.0.4](https://wiki.warframe.com/w/Update_31#Hotfix_31.0.4) | [forum](https://forums.warframe.com/topic/1293486-the-new-war-hotfix-3104/) | no |
| 1288 | 2021-12-21 | Hotfix 31.0.5 | [Update 31#Hotfix 31.0.5](https://wiki.warframe.com/w/Update_31#Hotfix_31.0.5) | [forum](https://forums.warframe.com/topic/1293591-the-new-war-hotfix-3105/) | yes |
| 1289 | 2022-01-04 | Hotfix 31.0.6 | [Update 31#Hotfix 31.0.6](https://wiki.warframe.com/w/Update_31#Hotfix_31.0.6) | [forum](https://forums.warframe.com/topic/1295743-the-new-war-hotfix-3106/) | no |
| 1290 | 2022-01-07 | Hotfix 31.0.7 | [Update 31#Hotfix 31.0.7](https://wiki.warframe.com/w/Update_31#Hotfix_31.0.7) | [forum](https://forums.warframe.com/topic/1296126-the-new-war-hotfix-3107/) | no |
| 1291 | 2022-01-12 | Hotfix 31.0.8 | [Update 31#Hotfix 31.0.8](https://wiki.warframe.com/w/Update_31#Hotfix_31.0.8) | [forum](https://forums.warframe.com/topic/1296775-the-new-war-hotfix-3108/) | yes |
| 1292 | 2022-01-12 | Hotfix 31.0.8.1 | [Update 31#Hotfix 31.0.8.1](https://wiki.warframe.com/w/Update_31#Hotfix_31.0.8.1) | [forum](https://forums.warframe.com/topic/1296794-the-new-war-hotfix-31081/) | no |
| 1293 | 2022-01-20 | Hotfix 31.0.9 | [Update 31#Hotfix 31.0.9](https://wiki.warframe.com/w/Update_31#Hotfix_31.0.9) | [forum](https://forums.warframe.com/topic/1297589-the-new-war-hotfix-3109/) | no |
| 1294 | 2022-01-20 | Hotfix 31.0.10 | [Update 31#Hotfix 31.0.10](https://wiki.warframe.com/w/Update_31#Hotfix_31.0.10) | [forum](https://forums.warframe.com/topic/1297649-the-new-war-hotfix-31010/) | no |
| 1295 | 2022-01-25 | Hotfix 31.0.11 | [Update 31#Hotfix 31.0.11](https://wiki.warframe.com/w/Update_31#Hotfix_31.0.11) | [forum](https://forums.warframe.com/topic/1298151-the-new-war-hotfix-31011/) | no |
| 1296 | 2022-02-09 | Update 31.1 | [Update 31#Update 31.1](https://wiki.warframe.com/w/Update_31#Update_31.1) | [forum](https://forums.warframe.com/topic/1299619-update-3110-echoes-of-war/) | yes |
| 1297 | 2022-02-09 | Hotfix 31.1.1 | [Update 31#Hotfix 31.1.1](https://wiki.warframe.com/w/Update_31#Hotfix_31.1.1) | [forum](https://forums.warframe.com/topic/1299718-echoes-of-war-hotfix-3111/) | no |
| 1298 | 2022-02-10 | Hotfix 31.1.2 | [Update 31#Hotfix 31.1.2](https://wiki.warframe.com/w/Update_31#Hotfix_31.1.2) | [forum](https://forums.warframe.com/topic/1299938-echoes-of-war-hotfix-3112/) | no |
| 1299 | 2022-02-15 | Hotfix 31.1.3 | [Update 31#Hotfix 31.1.3](https://wiki.warframe.com/w/Update_31#Hotfix_31.1.3) | [forum](https://forums.warframe.com/topic/1300539-echoes-of-war-banshee-mirage-prime-vault-hotfix-3113/) | yes |
| 1300 | 2022-02-15 | Hotfix 31.1.4 | [Update 31#Hotfix 31.1.4](https://wiki.warframe.com/w/Update_31#Hotfix_31.1.4) | [forum](https://forums.warframe.com/topic/1300561-echoes-of-war-banshee-mirage-prime-vault-hotfix-3114/) | no |
| 1301 | 2022-02-17 | Hotfix 31.1.5 | [Update 31#Hotfix 31.1.5](https://wiki.warframe.com/w/Update_31#Hotfix_31.1.5) | [forum](https://forums.warframe.com/topic/1300776-echoes-of-war-banshee-mirage-prime-vault-hotfix-3115/) | yes |
| 1302 | 2022-02-17 | Hotfix 31.1.6 | [Update 31#Hotfix 31.1.6](https://wiki.warframe.com/w/Update_31#Hotfix_31.1.6) | [forum](https://forums.warframe.com/topic/1300794-echoes-of-war-banshee-mirage-prime-vault-hotfix-3116/) | yes |
| 1303 | 2022-02-23 | Hotfix 31.1.7 | [Update 31#Hotfix 31.1.7](https://wiki.warframe.com/w/Update_31#Hotfix_31.1.7) | [forum](https://forums.warframe.com/topic/1301285-echoes-of-war-banshee-mirage-prime-vault-hotfix-3117/) | yes |
| 1304 | 2022-02-24 | Hotfix 31.1.8 | [Update 31#Hotfix 31.1.8](https://wiki.warframe.com/w/Update_31#Hotfix_31.1.8) | [forum](https://forums.warframe.com/topic/1301373-echoes-of-war-banshee-mirage-prime-vault-hotfix-3118/) | no |
| 1305 | 2022-03-16 | Update 31.2 | [Update 31#Update 31.2](https://wiki.warframe.com/w/Update_31#Update_31.2) | [forum](https://forums.warframe.com/topic/1302788-noras-mix-volume-1-update-3120/) | yes |
| 1306 | 2022-03-16 | Hotfix 31.2.0.1 | [Update 31#Hotfix 31.2.0.1](https://wiki.warframe.com/w/Update_31#Hotfix_31.2.0.1) | [forum](https://forums.warframe.com/topic/1302788-noras-mix-volume-1-update-3120-31201/) | no |
| 1307 | 2022-03-18 | Hotfix 31.2.1 | [Update 31#Hotfix 31.2.1](https://wiki.warframe.com/w/Update_31#Hotfix_31.2.1) | [forum](https://forums.warframe.com/topic/1303084-noras-mix-volume-1-hotfix-3121/) | no |
| 1308 | 2022-03-28 | Update 31.3 | [Update 31#Update 31.3](https://wiki.warframe.com/w/Update_31#Update_31.3) | [forum](https://forums.warframe.com/topic/1303793-garuda-prime-update-313/) | yes |
| 1309 | 2022-03-29 | Hotfix 31.3.1 | [Update 31#Hotfix 31.3.1](https://wiki.warframe.com/w/Update_31#Hotfix_31.3.1) | [forum](https://forums.warframe.com/topic/1303913-garuda-prime-hotfix-3131/) | yes |
| 1310 | 2022-04-27 | Update 31.5 | [Update 31#Update 31.5](https://wiki.warframe.com/w/Update_31#Update_31.5) | [forum](https://forums.warframe.com/topic/1305880-update-315-angels-of-the-zariman/) | yes |
| 1311 | 2022-04-27 | Hotfix 31.5.1 | [Update 31#Hotfix 31.5.1](https://wiki.warframe.com/w/Update_31#Hotfix_31.5.1) | [forum](https://forums.warframe.com/topic/1306144-angels-of-the-zariman-hotfix-3151/) | yes |
| 1312 | 2022-04-28 | Hotfix 31.5.2 | [Update 31#Hotfix 31.5.2](https://wiki.warframe.com/w/Update_31#Hotfix_31.5.2) | [forum](https://forums.warframe.com/topic/1306962-angels-of-the-zariman-hotfix-3152/) | no |
| 1313 | 2022-04-29 | Hotfix 31.5.3 | [Update 31#Hotfix 31.5.3](https://wiki.warframe.com/w/Update_31#Hotfix_31.5.3) | [forum](https://forums.warframe.com/topic/1307386-angels-of-the-zariman-hotfix-3153/) | no |
| 1314 | 2022-05-02 | Hotfix 31.5.4 | [Update 31#Hotfix 31.5.4](https://wiki.warframe.com/w/Update_31#Hotfix_31.5.4) | [forum](https://forums.warframe.com/topic/1308448-angels-of-the-zariman-hotfix-3154/) | yes |
| 1315 | 2022-05-03 | Hotfix 31.5.5 | [Update 31#Hotfix 31.5.5](https://wiki.warframe.com/w/Update_31#Hotfix_31.5.5) | [forum](https://forums.warframe.com/topic/1308821-angels-of-the-zariman-hotfix-3155/) | yes |
| 1316 | 2022-05-04 | Hotfix 31.5.6 | [Update 31#Hotfix 31.5.6](https://wiki.warframe.com/w/Update_31#Hotfix_31.5.6) | [forum](https://forums.warframe.com/topic/1309138-angels-of-the-zariman-hotfix-3156/) | yes |
| 1317 | 2022-05-06 | Hotfix 31.5.7 | [Update 31#Hotfix 31.5.7](https://wiki.warframe.com/w/Update_31#Hotfix_31.5.7) | [forum](https://forums.warframe.com/topic/1309646-angels-of-the-zariman-hotfix-3157/) | yes |
| 1318 | 2022-05-11 | Hotfix 31.5.8 | [Update 31#Hotfix 31.5.8](https://wiki.warframe.com/w/Update_31#Hotfix_31.5.8) | [forum](https://forums.warframe.com/topic/1310634-zephyr-chroma-prime-vault-hotfix-3158/) | yes |
| 1319 | 2022-05-12 | Hotfix 31.5.9 | [Update 31#Hotfix 31.5.9](https://wiki.warframe.com/w/Update_31#Hotfix_31.5.9) | [forum](https://forums.warframe.com/topic/1310849-zephyr-chroma-prime-vault-hotfix-3159/) | no |
| 1320 | 2022-05-17 | Hotfix 31.5.10 | [Update 31#Hotfix 31.5.10](https://wiki.warframe.com/w/Update_31#Hotfix_31.5.10) | [forum](https://forums.warframe.com/topic/1311547-zephyr-chroma-prime-vault-hotfix-31510/) | no |
| 1321 | 2022-05-17 | Hotfix 31.5.10.1 | [Update 31#Hotfix 31.5.10.1](https://wiki.warframe.com/w/Update_31#Hotfix_31.5.10.1) | [forum](https://forums.warframe.com/topic/1311547-zephyr-chroma-prime-vault-hotfix-31510-315101/) | no |
| 1322 | 2022-06-09 | Update 31.6 | [Update 31#Update 31.6](https://wiki.warframe.com/w/Update_31#Update_31.6) | [forum](https://forums.warframe.com/topic/1313506-echoes-of-the-zariman-update-316/) | yes |
| 1323 | 2022-06-09 | Hotfix 31.6.1 | [Update 31#Hotfix 31.6.1](https://wiki.warframe.com/w/Update_31#Hotfix_31.6.1) | [forum](https://forums.warframe.com/topic/1313629-echoes-of-the-zariman-hotfix-3161/) | no |
| 1324 | 2022-06-15 | Hotfix 31.6.2 | [Update 31#Hotfix 31.6.2](https://wiki.warframe.com/w/Update_31#Hotfix_31.6.2) | [forum](https://forums.warframe.com/topic/1314484-echoes-of-the-zariman-hotfix-3162/) | yes |
| 1325 | 2022-06-16 | Hotfix 31.6.3 | [Update 31#Hotfix 31.6.3](https://wiki.warframe.com/w/Update_31#Hotfix_31.6.3) | [forum](https://forums.warframe.com/topic/1314611-echoes-of-the-zariman-hotfix-3163/) | no |
| 1326 | 2022-07-14 | Hotfix 31.6.4 | [Update 31#Hotfix 31.6.4](https://wiki.warframe.com/w/Update_31#Hotfix_31.6.4) | [forum](https://forums.warframe.com/topic/1316486-nora%E2%80%99s-mix-vol2-hotfix-3164/) | yes |
| 1327 | 2022-07-16 | Update 31.7 | [Update 31#Update 31.7](https://wiki.warframe.com/w/Update_31#Update_31.7) | [forum](https://forums.warframe.com/topic/1316750-khora-prime-update-317/) | no |
| 1328 | 2022-07-28 | Hotfix 31.7.1 | [Update 31#Hotfix 31.7.1](https://wiki.warframe.com/w/Update_31#Hotfix_31.7.1) | [forum](https://forums.warframe.com/topic/1318073-khora-prime-hotfix-3171/) | no |
| 1329 | 2022-08-17 | Hotfix 31.7.2 | [Update 31#Hotfix 31.7.2](https://wiki.warframe.com/w/Update_31#Hotfix_31.7.2) | [forum](https://forums.warframe.com/topic/1319647-khora-prime-hotfix-3172/) | no |
| 1330 | 2022-09-07 | Update 32.0 | [Update 32#Update 32.0](https://wiki.warframe.com/w/Update_32#Update_32.0) | [forum](https://forums.warframe.com/topic/1321162-veilbreaker-update-32/) | yes |
| 1331 | 2022-09-07 | Hotfix 32.0.1 | [Update 32#Hotfix 32.0.1](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.1) | [forum](https://forums.warframe.com/topic/1321403-veilbreaker-hotfix-3201/) | yes |
| 1332 | 2022-09-08 | Hotfix 32.0.2 | [Update 32#Hotfix 32.0.2](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.2) | [forum](https://forums.warframe.com/topic/1321988-veilbreaker-hotfix-3202/) | yes |
| 1333 | 2022-09-14 | Hotfix 32.0.3 | [Update 32#Hotfix 32.0.3](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.3) | [forum](https://forums.warframe.com/topic/1323565-veilbreaker-hotfix-3203/) | no |
| 1334 | 2022-09-14 | Hotfix 32.0.4 | [Update 32#Hotfix 32.0.4](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.4) | [forum](https://forums.warframe.com/topic/1323704-veilbreaker-hotfix-3204/) | no |
| 1335 | 2022-09-15 | Hotfix 32.0.5 | [Update 32#Hotfix 32.0.5](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.5) | [forum](https://forums.warframe.com/topic/1324061-veilbreaker-hotfix-3205/) | no |
| 1336 | 2022-09-16 | Hotfix 32.0.6 | [Update 32#Hotfix 32.0.6](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.6) | [forum](https://forums.warframe.com/topic/1324264-veilbreaker-hotfix-3206/) | yes |
| 1337 | 2022-09-28 | Hotfix 32.0.7 | [Update 32#Hotfix 32.0.7](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.7) | [forum](https://forums.warframe.com/topic/1325904-veilbreaker-hotfix-3207/) | yes |
| 1338 | 2022-09-29 | Hotfix 32.0.8 | [Update 32#Hotfix 32.0.8](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.8) | [forum](https://forums.warframe.com/topic/1326150-veilbreaker-hotfix-3208/) | no |
| 1339 | 2022-10-05 | Hotfix 32.0.9 | [Update 32#Hotfix 32.0.9](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.9) | [forum](https://forums.warframe.com/topic/1327014-veilbreaker-revenant-prime-hotfix-3209/) | yes |
| 1340 | 2022-10-05 | Hotfix 32.0.10 | [Update 32#Hotfix 32.0.10](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.10) | [forum](https://forums.warframe.com/topic/1327047-veilbreaker-revenant-prime-hotfix-32010/) | no |
| 1341 | 2022-10-06 | Hotfix 32.0.11 | [Update 32#Hotfix 32.0.11](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.11) | [forum](https://forums.warframe.com/topic/1327157-veilbreaker-revenant-prime-hotfix-32011/) | no |
| 1342 | 2022-10-12 | Hotfix 32.0.12 | [Update 32#Hotfix 32.0.12](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.12) | [forum](https://forums.warframe.com/topic/1327814-veilbreaker-revenant-prime-hotfix-32012/) | yes |
| 1343 | 2022-10-14 | Hotfix 32.0.13 | [Update 32#Hotfix 32.0.13](https://wiki.warframe.com/w/Update_32#Hotfix_32.0.13) | [forum](https://forums.warframe.com/topic/1328026-veilbreaker-revenant-prime-hotfix-32013/) | yes |
| 1344 | 2022-11-02 | Update 32.1 | [Update 32#Update 32.1](https://wiki.warframe.com/w/Update_32#Update_32.1) | [forum](https://forums.warframe.com/topic/1329684-echoes-of-veilbreaker-update-321/) | yes |
| 1345 | 2022-11-03 | Hotfix 32.1.1 | [Update 32#Hotfix 32.1.1](https://wiki.warframe.com/w/Update_32#Hotfix_32.1.1) | [forum](https://forums.warframe.com/topic/1329952-echoes-of-veilbreaker-hotfix-3211/) | no |
| 1346 | 2022-11-04 | Hotfix 32.1.2 | [Update 32#Hotfix 32.1.2](https://wiki.warframe.com/w/Update_32#Hotfix_32.1.2) | [forum](https://forums.warframe.com/topic/1330095-echoes-of-veilbreaker-hotfix-3212/) | no |
| 1347 | 2022-11-08 | Hotfix 32.1.3 | [Update 32#Hotfix 32.1.3](https://wiki.warframe.com/w/Update_32#Hotfix_32.1.3) | [forum](https://forums.warframe.com/topic/1330541-echoes-of-veilbreaker-hotfix-3213/) | yes |
| 1348 | 2022-11-09 | Hotfix 32.1.4 | [Update 32#Hotfix 32.1.4](https://wiki.warframe.com/w/Update_32#Hotfix_32.1.4) | [forum](https://forums.warframe.com/topic/1330673-echoes-of-veilbreaker-hotfix-3214/) | yes |
| 1349 | 2022-11-30 | Update 32.2 | [Update 32#Update 32.2](https://wiki.warframe.com/w/Update_32#Update_32.2) | [forum](https://forums.warframe.com/topic/1332235-update-3220-lua’s-prey/) | yes |
| 1350 | 2022-11-30 | Hotfix 32.2.1 | [Update 32#Hotfix 32.2.1](https://wiki.warframe.com/w/Update_32#Hotfix_32.2.1) | [forum](https://forums.warframe.com/topic/1332403-lua’s-prey-hotfix-3221/) | yes |
| 1351 | 2022-12-01 | Hotfix 32.2.2 | [Update 32#Hotfix 32.2.2](https://wiki.warframe.com/w/Update_32#Hotfix_32.2.2) | [forum](https://forums.warframe.com/topic/1332685-lua%E2%80%99s-prey-hotfix-3222/) | no |
| 1352 | 2022-12-01 | Hotfix 32.2.3 | [Update 32#Hotfix 32.2.3](https://wiki.warframe.com/w/Update_32#Hotfix_32.2.3) | [forum](https://forums.warframe.com/topic/1332723-lua%E2%80%99s-prey-hotfix-3223/) | yes |
| 1353 | 2022-12-07 | Hotfix 32.2.4 | [Update 32#Hotfix 32.2.4](https://wiki.warframe.com/w/Update_32#Hotfix_32.2.4) | [forum](https://forums.warframe.com/topic/1333863-lua’s-prey-hotfix-3224/) | yes |
| 1354 | 2022-12-14 | Hotfix 32.2.5 | [Update 32#Hotfix 32.2.5](https://wiki.warframe.com/w/Update_32#Hotfix_32.2.5) | [forum](https://forums.warframe.com/topic/1334887-lua’s-prey-baruuk-prime-hotfix-3225/) | yes |
| 1355 | 2022-12-14 | Hotfix 32.2.6 | [Update 32#Hotfix 32.2.6](https://wiki.warframe.com/w/Update_32#Hotfix_32.2.6) | [forum](https://forums.warframe.com/topic/1334920-lua’s-prey-baruuk-prime-hotfix-3226/) | no |
| 1356 | 2022-12-15 | Hotfix 32.2.7 | [Update 32#Hotfix 32.2.7](https://wiki.warframe.com/w/Update_32#Hotfix_32.2.7) | [forum](https://forums.warframe.com/topic/1335045-lua’s-prey-baruuk-prime-hotfix-3227/) | no |
| 1357 | 2022-12-15 | Hotfix 32.2.8 | [Update 32#Hotfix 32.2.8](https://wiki.warframe.com/w/Update_32#Hotfix_32.2.8) | [forum](https://forums.warframe.com/topic/1335111-lua’s-prey-baruuk-prime-hotfix-3228/) | no |
| 1358 | 2023-01-11 | Hotfix 32.2.9 | [Update 32#Hotfix 32.2.9](https://wiki.warframe.com/w/Update_32#Hotfix_32.2.9) | [forum](https://forums.warframe.com/topic/1337369-lua%E2%80%99s-prey-baruuk-prime-hotfix-3229/) | no |
| 1359 | 2023-01-18 | Hotfix 32.2.10 | [Update 32#Hotfix 32.2.10](https://wiki.warframe.com/w/Update_32#Hotfix_32.2.10) | [forum](https://forums.warframe.com/topic/1337917-lua%E2%80%99s-prey-baruuk-prime-hotfix-32210/) | yes |
| 1360 | 2023-01-18 | Hotfix 32.2.10.1 | [Update 32#Hotfix 32.2.10.1](https://wiki.warframe.com/w/Update_32#Hotfix_32.2.10.1) | [forum](https://forums.warframe.com/topic/1337917-lua%E2%80%99s-prey-baruuk-prime-hotfix-32210-322101/) | no |
| 1361 | 2023-02-15 | Update 32.3 | [Update 32#Update 32.3](https://wiki.warframe.com/w/Update_32#Update_32.3) | [forum](https://forums.warframe.com/topic/1339890-update-323-citrines-last-wish/) | yes |
| 1362 | 2023-02-15 | Hotfix 32.3.1 | [Update 32#Hotfix 32.3.1](https://wiki.warframe.com/w/Update_32#Hotfix_32.3.1) | [forum](https://forums.warframe.com/topic/1340008-citrine%E2%80%99s-last-wish-hotfix-3231/) | no |
| 1363 | 2023-02-16 | Hotfix 32.3.2 | [Update 32#Hotfix 32.3.2](https://wiki.warframe.com/w/Update_32#Hotfix_32.3.2) | [forum](https://forums.warframe.com/topic/1340302-citrine%E2%80%99s-last-wish-hotfix-3232/) | yes |
| 1364 | 2023-02-17 | Hotfix 32.3.3 | [Update 32#Hotfix 32.3.3](https://wiki.warframe.com/w/Update_32#Hotfix_32.3.3) | [forum](https://forums.warframe.com/topic/1340528-citrine%E2%80%99s-last-wish-hotfix-3233/) | yes |
| 1365 | 2023-02-23 | Hotfix 32.3.4 | [Update 32#Hotfix 32.3.4](https://wiki.warframe.com/w/Update_32#Hotfix_32.3.4) | [forum](https://forums.warframe.com/topic/1341304-citrine%E2%80%99s-last-wish-hotfix-3234/) | yes |
| 1366 | 2023-02-28 | Hotfix 32.3.5 | [Update 32#Hotfix 32.3.5](https://wiki.warframe.com/w/Update_32#Hotfix_32.3.5) | [forum](https://forums.warframe.com/topic/1341742-citrine’s-last-wish-hotfix-3235/) | no |
| 1367 | 2023-03-15 | Hotfix 32.3.6 | [Update 32#Hotfix 32.3.6](https://wiki.warframe.com/w/Update_32#Hotfix_32.3.6) | [forum](https://forums.warframe.com/topic/1343101-hildryn-prime-hotfix-3236/) | yes |
| 1368 | 2023-03-16 | Hotfix 32.3.7 | [Update 32#Hotfix 32.3.7](https://wiki.warframe.com/w/Update_32#Hotfix_32.3.7) | [forum](https://forums.warframe.com/topic/1343227-hildryn-prime-hotfix-3237/) | no |
| 1369 | 2023-04-26 | Update 33.0 | [Update 33#Update 33.0](https://wiki.warframe.com/w/Update_33#Update_33.0) | [forum](https://forums.warframe.com/topic/1346011-pc-update-33-the-duviri-paradox/) | yes |
| 1370 | 2023-04-27 | Hotfix 33.0.1 | [Update 33#Hotfix 33.0.1](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.1) | [forum](https://forums.warframe.com/topic/1346399-the-duviri-paradox-hotfix-3301/) | yes |
| 1371 | 2023-04-27 | Hotfix 33.0.2 | [Update 33#Hotfix 33.0.2](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.2) | [forum](https://forums.warframe.com/topic/1347241-the-duviri-paradox-hotfix-3302/) | no |
| 1372 | 2023-04-28 | Hotfix 33.0.3 | [Update 33#Hotfix 33.0.3](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.3) | [forum](https://forums.warframe.com/topic/1348031-the-duviri-paradox-hotfix-3303/) | yes |
| 1373 | 2023-05-02 | Hotfix 33.0.4 | [Update 33#Hotfix 33.0.4](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.4) | [forum](https://forums.warframe.com/topic/1349876-the-duviri-paradox-hotfix-3304/) | no |
| 1374 | 2023-05-03 | Hotfix 33.0.5 | [Update 33#Hotfix 33.0.5](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.5) | [forum](https://forums.warframe.com/topic/1350382-the-duviri-paradox-hotfix-3305/) | no |
| 1375 | 2023-05-04 | Hotfix 33.0.6 | [Update 33#Hotfix 33.0.6](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.6) | [forum](https://forums.warframe.com/topic/1350710-the-duviri-paradox-hotfix-3306/) | yes |
| 1376 | 2023-05-09 | Hotfix 33.0.7 | [Update 33#Hotfix 33.0.7](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.7) | [forum](https://forums.warframe.com/topic/1351843-the-duviri-paradox-hotfix-3307/) | yes |
| 1377 | 2023-05-11 | Hotfix 33.0.8 | [Update 33#Hotfix 33.0.8](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.8) | [forum](https://forums.warframe.com/topic/1352273-the-duviri-paradox-hotfix-3308/) | no |
| 1378 | 2023-05-11 | Hotfix 33.0.9 | [Update 33#Hotfix 33.0.9](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.9) | [forum](https://forums.warframe.com/topic/1352290-the-duviri-paradox-hotfix-3309/) | no |
| 1379 | 2023-05-12 | Hotfix 33.0.10 | [Update 33#Hotfix 33.0.10](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.10) | [forum](https://forums.warframe.com/topic/1352431-the-duviri-paradox-hotfix-33010/) | no |
| 1380 | 2023-05-24 | Hotfix 33.0.11 | [Update 33#Hotfix 33.0.11](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.11) | [forum](https://forums.warframe.com/topic/1354230-the-duviri-paradox-hotfix-33011-12/) | yes |
| 1381 | 2023-05-24 | Hotfix 33.0.12 | [Update 33#Hotfix 33.0.12](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.12) | [forum](https://forums.warframe.com/topic/1354230-the-duviri-paradox-hotfix-33011-12/?do=findComment&comment=12797443) | no |
| 1382 | 2023-05-26 | Hotfix 33.0.13 | [Update 33#Hotfix 33.0.13](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.13) | [forum](https://forums.warframe.com/topic/1354540-the-duviri-paradox-hotfix-33013/) | yes |
| 1383 | 2023-05-29 | Hotfix 33.0.14 | [Update 33#Hotfix 33.0.14](https://wiki.warframe.com/w/Update_33#Hotfix_33.0.14) | [forum](https://forums.warframe.com/topic/1354992-the-duviri-paradox-hotfix-33014/) | no |
| 1384 | 2023-06-21 | Update 33.5 | [Update 33#Update 33.5](https://wiki.warframe.com/w/Update_33#Update_33.5) | [forum](https://forums.warframe.com/topic/1357210-update-335-the-seven-crimes-of-kullervo/) | yes |
| 1385 | 2023-06-21 | Hotfix 33.5.1 | [Update 33#Hotfix 33.5.1](https://wiki.warframe.com/w/Update_33#Hotfix_33.5.1) | [forum](https://forums.warframe.com/topic/1357355-the-seven-crimes-of-kullervo-hotfix-3351/) | yes |
| 1386 | 2023-06-21 | Hotfix 33.5.2 | [Update 33#Hotfix 33.5.2](https://wiki.warframe.com/w/Update_33#Hotfix_33.5.2) | [forum](https://forums.warframe.com/topic/1357778-the-seven-crimes-of-kullervo-hotfix-3352/) | yes |
| 1387 | 2023-06-23 | Hotfix 33.5.3 | [Update 33#Hotfix 33.5.3](https://wiki.warframe.com/w/Update_33#Hotfix_33.5.3) | [forum](https://forums.warframe.com/topic/1358046-the-seven-crimes-of-kullervo-hotfix-3353/) | yes |
| 1388 | 2023-06-28 | Hotfix 33.5.4 | [Update 33#Hotfix 33.5.4](https://wiki.warframe.com/w/Update_33#Hotfix_33.5.4) | [forum](https://forums.warframe.com/topic/1358812-the-seven-crimes-of-kullervo-hotfix-3354) | yes |
| 1389 | 2023-07-06 | Hotfix 33.5.5 | [Update 33#Hotfix 33.5.5](https://wiki.warframe.com/w/Update_33#Hotfix_33.5.5) | [forum](https://forums.warframe.com/topic/1359583-the-seven-crimes-of-kullervo-hotfix-3355/) | yes |
| 1390 | 2023-07-07 | Hotfix 33.5.6 | [Update 33#Hotfix 33.5.6](https://wiki.warframe.com/w/Update_33#Hotfix_33.5.6) | [forum](https://forums.warframe.com/topic/1359716-the-seven-crimes-of-kullervo-hotfix-3356/) | no |
| 1391 | 2023-07-27 | Update 33.6 | [Update 33#Update 33.6](https://wiki.warframe.com/w/Update_33#Update_33.6) | [forum](https://forums.warframe.com/topic/1361249-update-336-echoes-of-duviri/) | yes |
| 1392 | 2023-07-31 | Hotfix 33.6.1 | [Update 33#Hotfix 33.6.1](https://wiki.warframe.com/w/Update_33#Hotfix_33.6.1) | [forum](https://forums.warframe.com/topic/1362046-echoes-of-duviri-hotfix-3361/) | yes |
| 1393 | 2023-08-01 | Hotfix 33.6.2 | [Update 33#Hotfix 33.6.2](https://wiki.warframe.com/w/Update_33#Hotfix_33.6.2) | [forum](https://forums.warframe.com/topic/1362251-echoes-of-duviri-hotfix-3362/) | no |
| 1394 | 2023-08-03 | Hotfix 33.6.3 | [Update 33#Hotfix 33.6.3](https://wiki.warframe.com/w/Update_33#Hotfix_33.6.3) | [forum](https://forums.warframe.com/topic/1362533-echoes-of-duviri-hotfix-3363/) | yes |
| 1395 | 2023-08-15 | Hotfix 33.6.4 | [Update 33#Hotfix 33.6.4](https://wiki.warframe.com/w/Update_33#Hotfix_33.6.4) | [forum](https://forums.warframe.com/topic/1363540-echoes-of-duviri-hotfix-3364/) | yes |
| 1396 | 2023-08-21 | Hotfix 33.6.5 | [Update 33#Hotfix 33.6.5](https://wiki.warframe.com/w/Update_33#Hotfix_33.6.5) | [forum](https://forums.warframe.com/topic/1363995-echoes-of-duviri-hotfix-3365/) | yes |
| 1397 | 2023-08-25 | Hotfix 33.6.6 | [Update 33#Hotfix 33.6.6](https://wiki.warframe.com/w/Update_33#Hotfix_33.6.6) | [forum](https://forums.warframe.com/topic/1364269-echoes-of-duviri-hotfix-3366/) | no |
| 1398 | 2023-08-31 | Hotfix 33.6.7 | [Update 33#Hotfix 33.6.7](https://wiki.warframe.com/w/Update_33#Hotfix_33.6.7) | [forum](https://forums.warframe.com/topic/1365014-echoes-of-duviri-hotfix-3367/) | yes |
| 1399 | 2023-09-06 | Hotfix 33.6.8 | [Update 33#Hotfix 33.6.8](https://wiki.warframe.com/w/Update_33#Hotfix_33.6.8) | [forum](https://forums.warframe.com/topic/1365497-echoes-of-duviri-hotfix-3368/) | no |
| 1400 | 2023-09-12 | Hotfix 33.6.9 | [Update 33#Hotfix 33.6.9](https://wiki.warframe.com/w/Update_33#Hotfix_33.6.9) | [forum](https://forums.warframe.com/topic/1365884-echoes-of-duviri-hotfix-3369/) | yes |
| 1401 | 2023-10-18 | Update 34.0 | [Update 34#Update 34.0](https://wiki.warframe.com/w/Update_34#Update_34.0) | [forum](https://forums.warframe.com/topic/1368153-abyss-of-dagath-update-34/) | yes |
| 1402 | 2023-10-18 | Hotfix 34.0.1 | [Update 34#Hotfix 34.0.1](https://wiki.warframe.com/w/Update_34#Hotfix_34.0.1) | [forum](https://forums.warframe.com/topic/1368368-abyss-of-dagath-hotfix-3401/) | yes |
| 1403 | 2023-10-19 | Hotfix 34.0.2 | [Update 34#Hotfix 34.0.2](https://wiki.warframe.com/w/Update_34#Hotfix_34.0.2) | [forum](https://forums.warframe.com/topic/1368767-abyss-of-dagath-hotfix-3402/) | yes |
| 1404 | 2023-10-20 | Hotfix 34.0.3 | [Update 34#Hotfix 34.0.3](https://wiki.warframe.com/w/Update_34#Hotfix_34.0.3) | [forum](https://forums.warframe.com/topic/1369004-abyss-of-dagath-hotfix-3403/) | no |
| 1405 | 2023-10-24 | Hotfix 34.0.4 | [Update 34#Hotfix 34.0.4](https://wiki.warframe.com/w/Update_34#Hotfix_34.0.4) | [forum](https://forums.warframe.com/topic/1369743-abyss-of-dagath-hotfix-3404/) | yes |
| 1406 | 2023-10-26 | Hotfix 34.0.5 | [Update 34#Hotfix 34.0.5](https://wiki.warframe.com/w/Update_34#Hotfix_34.0.5) | [forum](https://forums.warframe.com/topic/1370054-abyss-of-dagath-hotfix-3405/) | yes |
| 1407 | 2023-10-30 | Hotfix 34.0.6 | [Update 34#Hotfix 34.0.6](https://wiki.warframe.com/w/Update_34#Hotfix_34.0.6) | [forum](https://forums.warframe.com/topic/1370642-abyss-of-dagath-hotfix-3406/) | yes |
| 1408 | 2023-11-02 | Hotfix 34.0.7 | [Update 34#Hotfix 34.0.7](https://wiki.warframe.com/w/Update_34#Hotfix_34.0.7) | [forum](https://forums.warframe.com/topic/1370957-abyss-of-dagath-hotfix-3407/) | yes |
| 1409 | 2023-11-09 | Hotfix 34.0.8 | [Update 34#Hotfix 34.0.8](https://wiki.warframe.com/w/Update_34#Hotfix_34.0.8) | [forum](https://forums.warframe.com/topic/1371707-abyss-of-dagath-hotfix-3408/) | yes |
| 1410 | 2023-11-09 | Hotfix 34.0.8.1 | [Update 34#Hotfix 34.0.8.1](https://wiki.warframe.com/w/Update_34#Hotfix_34.0.8.1) | [forum](https://forums.warframe.com/topic/1371707-abyss-of-dagath-hotfix-3408-34081/page/2/#comment-12902747) | no |
| 1411 | 2023-12-13 | Update 35.0 | [Update 35#Update 35.0](https://wiki.warframe.com/w/Update_35#Update_35.0) | [forum](https://forums.warframe.com/topic/1374376-update-35-whispers-in-the-walls/) | yes |
| 1412 | 2023-12-13 | Hotfix 35.0.1 | [Update 35#Hotfix 35.0.1](https://wiki.warframe.com/w/Update_35#Hotfix_35.0.1) | [forum](https://forums.warframe.com/topic/1374579-whispers-in-the-walls-hotfix-3501/) | no |
| 1413 | 2023-12-14 | Hotfix 35.0.2 | [Update 35#Hotfix 35.0.2](https://wiki.warframe.com/w/Update_35#Hotfix_35.0.2) | [forum](https://forums.warframe.com/topic/1375130-whispers-in-the-walls-hotfix-3502/) | no |
| 1414 | 2023-12-18 | Hotfix 35.0.3 | [Update 35#Hotfix 35.0.3](https://wiki.warframe.com/w/Update_35#Hotfix_35.0.3) | [forum](https://forums.warframe.com/topic/1376340-whispers-in-the-walls-hotfix-3503/) | yes |
| 1415 | 2023-12-20 | Hotfix 35.0.4 | [Update 35#Hotfix 35.0.4](https://wiki.warframe.com/w/Update_35#Hotfix_35.0.4) | [forum](https://forums.warframe.com/topic/1377055-whispers-in-the-walls-hotfix-3504/) | yes |
| 1416 | 2023-12-21 | Hotfix 35.0.5 | [Update 35#Hotfix 35.0.5](https://wiki.warframe.com/w/Update_35#Hotfix_35.0.5) | [forum](https://forums.warframe.com/topic/1377342-whispers-in-the-walls-hotfix-3505/) | yes |
| 1417 | 2023-12-22 | Hotfix 35.0.6 | [Update 35#Hotfix 35.0.6](https://wiki.warframe.com/w/Update_35#Hotfix_35.0.6) | [forum](https://forums.warframe.com/topic/1377693-whispers-in-the-walls-hotfix-3506/) | no |
| 1418 | 2024-01-09 | Hotfix 35.0.7 | [Update 35#Hotfix 35.0.7](https://wiki.warframe.com/w/Update_35#Hotfix_35.0.7) | [forum](https://forums.warframe.com/topic/1380121-whispers-in-the-walls-hotfix-3507/) | yes |
| 1419 | 2024-01-11 | Hotfix 35.0.8 | [Update 35#Hotfix 35.0.8](https://wiki.warframe.com/w/Update_35#Hotfix_35.0.8) | [forum](https://forums.warframe.com/topic/1380343-whispers-in-the-walls-hotfix-3508/) | yes |
| 1420 | 2024-01-17 | Hotfix 35.0.9 | [Update 35#Hotfix 35.0.9](https://wiki.warframe.com/w/Update_35#Hotfix_35.0.9) | [forum](https://forums.warframe.com/topic/1381000-whispers-in-the-walls-gauss-prime-hotfix-3509/) | yes |
| 1421 | 2024-01-18 | Hotfix 35.0.10 | [Update 35#Hotfix 35.0.10](https://wiki.warframe.com/w/Update_35#Hotfix_35.0.10) | [forum](https://forums.warframe.com/topic/1381251-whispers-in-the-walls-hotfix-35010/) | no |
| 1422 | 2024-01-24 | Hotfix 35.0.11 | [Update 35#Hotfix 35.0.11](https://wiki.warframe.com/w/Update_35#Hotfix_35.0.11) | [forum](https://forums.warframe.com/topic/1382055-whispers-in-the-walls-hotfix-35011/) | yes |
| 1423 | 2024-02-20 | Update 35.1 | [Update 35#Update 35.1](https://wiki.warframe.com/w/Update_35#Update_35.1) | [forum](https://forums.warframe.com/topic/1384908-whispers-in-the-walls-update-3510/) | no |
| 1424 | 2024-02-21 | Hotfix 35.1.1 | [Update 35#Hotfix 35.1.1](https://wiki.warframe.com/w/Update_35#Hotfix_35.1.1) | [forum](https://forums.warframe.com/topic/1385226-whispers-in-the-walls-hotfix-3511/) | no |
| 1425 | 2024-02-28 | Hotfix 35.1.2 | [Update 35#Hotfix 35.1.2](https://wiki.warframe.com/w/Update_35#Hotfix_35.1.2) | [forum](https://forums.warframe.com/topic/1386143-whispers-in-the-walls-hotfix-3512/) | yes |
| 1426 | 2024-03-27 | Update 35.5 | [Update 35#Update 35.5](https://wiki.warframe.com/w/Update_35#Update_35.5) | [forum](https://forums.warframe.com/topic/1388638-pc-update-355-dante-unbound/) | yes |
| 1427 | 2024-03-27 | Hotfix 35.5.1 | [Update 35#Hotfix 35.5.1](https://wiki.warframe.com/w/Update_35#Hotfix_35.5.1) | [forum](https://forums.warframe.com/topic/1389042-pc-dante-unbound-hotfix-3551/) | yes |
| 1428 | 2024-03-28 | Hotfix 35.5.2 | [Update 35#Hotfix 35.5.2](https://wiki.warframe.com/w/Update_35#Hotfix_35.5.2) | [forum](https://forums.warframe.com/topic/1389042-pc-dante-unbound-hotfix-3551/) | yes |
| 1429 | 2024-04-04 | Hotfix 35.5.3 | [Update 35#Hotfix 35.5.3](https://wiki.warframe.com/w/Update_35#Hotfix_35.5.3) | [forum](https://forums.warframe.com/topic/1391568-pc-dante-unbound-deep-archimedea-hotfix-3553/) | yes |
| 1430 | 2024-04-05 | Hotfix 35.5.4 | [Update 35#Hotfix 35.5.4](https://wiki.warframe.com/w/Update_35#Hotfix_35.5.4) | [forum](https://forums.warframe.com/topic/1392126-pc-dante-unbound-hotfix-3554/) | yes |
| 1431 | 2024-04-05 | Hotfix 35.5.5 | [Update 35#Hotfix 35.5.5](https://wiki.warframe.com/w/Update_35#Hotfix_35.5.5) | [forum](https://forums.warframe.com/topic/1392198-pc-dante-unbound-hotfix-3555/) | no |
| 1432 | 2024-04-10 | Hotfix 35.5.6 | [Update 35#Hotfix 35.5.6](https://wiki.warframe.com/w/Update_35#Hotfix_35.5.6) | [forum](https://forums.warframe.com/topic/1393246-pc-dante-unbound-hotfix-3556/) | yes |
| 1433 | 2024-04-17 | Hotfix 35.5.7 | [Update 35#Hotfix 35.5.7](https://wiki.warframe.com/w/Update_35#Hotfix_35.5.7) | [forum](https://forums.warframe.com/topic/1394369-pc-dante-unbound-hotfix-3557/) | yes |
| 1434 | 2024-04-24 | Hotfix 35.5.8 | [Update 35#Hotfix 35.5.8](https://wiki.warframe.com/w/Update_35#Hotfix_35.5.8) | [forum](https://forums.warframe.com/topic/1395221-pc-dante-unbound-hotfix-3558/) | yes |
| 1435 | 2024-05-01 | Hotfix 35.5.9 | [Update 35#Hotfix 35.5.9](https://wiki.warframe.com/w/Update_35#Hotfix_35.5.9) | [forum](https://forums.warframe.com/topic/1396067-pc-dante-unbound-protea-prime-hotfix-3559/) | no |
| 1436 | 2024-05-01 | Hotfix 35.5.10 | [Update 35#Hotfix 35.5.10](https://wiki.warframe.com/w/Update_35#Hotfix_35.5.10) | [forum](https://forums.warframe.com/topic/1396104-pc-dante-unbound-hotfix-35510/) | no |
| 1437 | 2024-05-07 | Hotfix 35.5.11 | [Update 35#Hotfix 35.5.11](https://wiki.warframe.com/w/Update_35#Hotfix_35.5.11) | [forum](https://forums.warframe.com/topic/1396832-pc-dante-unbound-hotfix-35511/) | no |
| 1438 | 2024-05-15 | Update 35.6 | [Update 35#Update 35.6](https://wiki.warframe.com/w/Update_35#Update_35.6) | [forum](https://forums.warframe.com/topic/1397622-pc-nightwave-noras-mix-vol6-update-356/) | yes |
| 1439 | 2024-05-16 | Hotfix 35.6.1 | [Update 35#Hotfix 35.6.1](https://wiki.warframe.com/w/Update_35#Hotfix_35.6.1) | [forum](https://forums.warframe.com/topic/1397735-nora’s-mix-vol-6-hotfix-3561/) | no |
| 1440 | 2024-06-18 | Update 36.0 | [Update 36#Update 36.0](https://wiki.warframe.com/w/Update_36#Update_36.0) | [forum](https://forums.warframe.com/topic/1400346-update-36-jade-shadows/) | yes |
| 1441 | 2024-06-19 | Hotfix 36.0.1 | [Update 36#Hotfix 36.0.1](https://wiki.warframe.com/w/Update_36#Hotfix_36.0.1) | [forum](https://forums.warframe.com/topic/1401037-jade-shadows-hotfix-3601/) | yes |
| 1442 | 2024-06-19 | Hotfix 36.0.2 | [Update 36#Hotfix 36.0.2](https://wiki.warframe.com/w/Update_36#Hotfix_36.0.2) | [forum](https://forums.warframe.com/topic/1401227-jade-shadows-hotfix-3602/) | yes |
| 1443 | 2024-06-20 | Hotfix 36.0.3 | [Update 36#Hotfix 36.0.3](https://wiki.warframe.com/w/Update_36#Hotfix_36.0.3) | [forum](https://forums.warframe.com/topic/1401748-jade-shadows-hotfix-3603/) | yes |
| 1444 | 2024-06-26 | Hotfix 36.0.4 | [Update 36#Hotfix 36.0.4](https://wiki.warframe.com/w/Update_36#Hotfix_36.0.4) | [forum](https://forums.warframe.com/topic/1403271-jade-shadows-hotfix-3604/) | yes |
| 1445 | 2024-07-20 | Hotfix 36.0.5 | [Update 36#Hotfix 36.0.5](https://wiki.warframe.com/w/Update_36#Hotfix_36.0.5) | [forum](https://forums.warframe.com/topic/1406078-jade-shadows-hotfix-3605/) | yes |
| 1446 | 2024-07-20 | Hotfix 36.0.6 | [Update 36#Hotfix 36.0.6](https://wiki.warframe.com/w/Update_36#Hotfix_36.0.6) | [forum](https://forums.warframe.com/topic/1406148-jade-shadows-hotfix-3606/) | no |
| 1447 | 2024-07-22 | Hotfix 36.0.7 | [Update 36#Hotfix 36.0.7](https://wiki.warframe.com/w/Update_36#Hotfix_36.0.7) | [forum](https://forums.warframe.com/topic/1406527-jade-shadows-hotfix-3607/) | no |
| 1448 | 2024-07-25 | Hotfix 36.0.8 | [Update 36#Hotfix 36.0.8](https://wiki.warframe.com/w/Update_36#Hotfix_36.0.8) | [forum](https://forums.warframe.com/topic/1407034-jade-shadows-hotfix-3608/) | yes |
| 1449 | 2024-08-21 | Update 36.1 | [Update 36#Update 36.1](https://wiki.warframe.com/w/Update_36#Update_36.1) | [forum](https://forums.warframe.com/topic/1409856-update-3610-the-lotus-eaters/) | yes |
| 1450 | 2024-08-21 | Hotfix 36.1.1 | [Update 36#Hotfix 36.1.1](https://wiki.warframe.com/w/Update_36#Hotfix_36.1.1) | [forum](https://forums.warframe.com/topic/1409922-the-lotus-eaters-hotfix-3611/) | no |
| 1451 | 2024-08-22 | Hotfix 36.1.2 | [Update 36#Hotfix 36.1.2](https://wiki.warframe.com/w/Update_36#Hotfix_36.1.2) | [forum](https://forums.warframe.com/topic/1410113-the-lotus-eaters-hotfix-3612/) | no |
| 1452 | 2024-08-27 | Hotfix 36.1.3 | [Update 36#Hotfix 36.1.3](https://wiki.warframe.com/w/Update_36#Hotfix_36.1.3) | [forum](https://forums.warframe.com/topic/1410851-the-lotus-eaters-hotfix-3613/) | no |
| 1453 | 2024-08-28 | Hotfix 36.1.4 | [Update 36#Hotfix 36.1.4](https://wiki.warframe.com/w/Update_36#Hotfix_36.1.4) | [forum](https://forums.warframe.com/topic/1410999-the-lotus-eaters-hotfix-3614/) | yes |
| 1454 | 2024-09-03 | Hotfix 36.1.5 | [Update 36#Hotfix 36.1.5](https://wiki.warframe.com/w/Update_36#Hotfix_36.1.5) | [forum](https://forums.warframe.com/topic/1411706-the-lotus-eaters-hotfix-3615/) | no |
| 1455 | 2024-09-05 | Hotfix 36.1.6 | [Update 36#Hotfix 36.1.6](https://wiki.warframe.com/w/Update_36#Hotfix_36.1.6) | [forum](https://forums.warframe.com/topic/1411953-the-lotus-eaters-hotfix-3616/) | no |
| 1456 | 2024-09-05 | Hotfix 36.1.6.1 | [Update 36#Hotfix 36.1.6.1](https://wiki.warframe.com/w/Update_36#Hotfix_36.1.6.1) | [forum](https://forums.warframe.com/topic/1411953-the-lotus-eaters-hotfix-3616-36161/) | no |
| 1457 | 2024-10-02 | Update 37.0 | [Update 37#Update 37.0](https://wiki.warframe.com/w/Update_37#Update_37.0) | [forum](https://forums.warframe.com/topic/1414770-update-37-koumei-the-five-fates/) | yes |
| 1458 | 2024-10-02 | Hotfix 37.0.1 | [Update 37#Hotfix 37.0.1](https://wiki.warframe.com/w/Update_37#Hotfix_37.0.1) | [forum](https://forums.warframe.com/topic/1415059-koumei-the-five-fates-hotfix-3701/) | yes |
| 1459 | 2024-10-03 | Hotfix 37.0.2 | [Update 37#Hotfix 37.0.2](https://wiki.warframe.com/w/Update_37#Hotfix_37.0.2) | [forum](https://forums.warframe.com/topic/1415797-koumei-the-five-fates-hotfix-3702/) | yes |
| 1460 | 2024-10-04 | Hotfix 37.0.3 | [Update 37#Hotfix 37.0.3](https://wiki.warframe.com/w/Update_37#Hotfix_37.0.3) | [forum](https://forums.warframe.com/topic/1416262-koumei-the-five-fates-hotfix-3703/) | no |
| 1461 | 2024-10-10 | Hotfix 37.0.4 | [Update 37#Hotfix 37.0.4](https://wiki.warframe.com/w/Update_37#Hotfix_37.0.4) | [forum](https://forums.warframe.com/topic/1418210-koumei-the-five-fates-hotfix-3704/) | yes |
| 1462 | 2024-10-10 | Hotfix 37.0.5 | [Update 37#Hotfix 37.0.5](https://wiki.warframe.com/w/Update_37#Hotfix_37.0.5) | [forum](https://forums.warframe.com/topic/1418289-koumei-the-five-fates-hotfix-3705/) | no |
| 1463 | 2024-10-11 | Hotfix 37.0.6 | [Update 37#Hotfix 37.0.6](https://wiki.warframe.com/w/Update_37#Hotfix_37.0.6) | [forum](https://forums.warframe.com/topic/1418558-koumei-the-five-fates-hotfix-3706/) | no |
| 1464 | 2024-10-16 | Hotfix 37.0.7 | [Update 37#Hotfix 37.0.7](https://wiki.warframe.com/w/Update_37#Hotfix_37.0.7) | [forum](https://forums.warframe.com/topic/1419483-koumei-the-five-fates-hotfix-3707/) | yes |
| 1465 | 2024-10-16 | Hotfix 37.0.8 | [Update 37#Hotfix 37.0.8](https://wiki.warframe.com/w/Update_37#Hotfix_37.0.8) | [forum](https://forums.warframe.com/topic/1419626-koumei-the-five-fates-hotfix-3708/) | no |
| 1466 | 2024-11-13 | Hotfix 37.0.9 | [Update 37#Hotfix 37.0.9](https://wiki.warframe.com/w/Update_37#Hotfix_37.0.9) | [forum](https://forums.warframe.com/topic/1422994-koumei-the-five-fates-xaku-prime-hotfix-3709/) | yes |
| 1467 | 2024-11-13 | Hotfix 37.0.10 | [Update 37#Hotfix 37.0.10](https://wiki.warframe.com/w/Update_37#Hotfix_37.0.10) | [forum](https://forums.warframe.com/topic/1423049-koumei-the-five-fates-hotfix-37010/) | yes |
| 1468 | 2024-11-14 | Hotfix 37.0.11 | [Update 37#Hotfix 37.0.11](https://wiki.warframe.com/w/Update_37#Hotfix_37.0.11) | [forum](https://forums.warframe.com/topic/1423181-koumei-the-five-fates-hotfix-37011/) | no |
| 1469 | 2024-12-13 | Update 38.0 | [Update 38#Update 38.0](https://wiki.warframe.com/w/Update_38#Update_38.0) | [forum](https://forums.warframe.com/topic/1425786-update-38-warframe-1999/) | yes |
| 1470 | 2024-12-14 | Hotfix 38.0.1 | [Update 38#Hotfix 38.0.1](https://wiki.warframe.com/w/Update_38#Hotfix_38.0.1) | [forum](https://forums.warframe.com/topic/1426249-warframe-1999-hotfix-3801/) | yes |
| 1471 | 2024-12-14 | Hotfix 38.0.2 | [Update 38#Hotfix 38.0.2](https://wiki.warframe.com/w/Update_38#Hotfix_38.0.2) | [forum](https://forums.warframe.com/topic/1426805-warframe-1999-hotfix-3802/) | no |
| 1472 | 2024-12-16 | Hotfix 38.0.3 | [Update 38#Hotfix 38.0.3](https://wiki.warframe.com/w/Update_38#Hotfix_38.0.3) | [forum](https://forums.warframe.com/topic/1428096-warframe-1999-hotfix-3803/) | yes |
| 1473 | 2024-12-17 | Hotfix 38.0.4 | [Update 38#Hotfix 38.0.4](https://wiki.warframe.com/w/Update_38#Hotfix_38.0.4) | [forum](https://forums.warframe.com/topic/1428568-warframe-1999-hotfix-3804/) | yes |
| 1474 | 2024-12-18 | Hotfix 38.0.5 | [Update 38#Hotfix 38.0.5](https://wiki.warframe.com/w/Update_38#Hotfix_38.0.5) | [forum](https://forums.warframe.com/topic/1429043-warframe-1999-hotfix-3805/) | yes |
| 1475 | 2025-01-09 | Hotfix 38.0.6 | [Update 38#Hotfix 38.0.6](https://wiki.warframe.com/w/Update_38#Hotfix_38.0.6) | [forum](https://forums.warframe.com/topic/1433715-warframe-1999-hotfix-3806/) | yes |
| 1476 | 2025-01-14 | Hotfix 38.0.7 | [Update 38#Hotfix 38.0.7](https://wiki.warframe.com/w/Update_38#Hotfix_38.0.7) | [forum](https://forums.warframe.com/topic/1434747-warframe-1999-hotfix-3807/) | yes |
| 1477 | 2025-02-06 | Hotfix 38.0.8 | [Update 38#Hotfix 38.0.8](https://wiki.warframe.com/w/Update_38#Hotfix_38.0.8) | [forum](https://forums.warframe.com/topic/1437792-rhino-heirloom-hotfix-3808/) | yes |
| 1478 | 2025-02-07 | Hotfix 38.0.9 | [Update 38#Hotfix 38.0.9](https://wiki.warframe.com/w/Update_38#Hotfix_38.0.9) | [forum](https://forums.warframe.com/topic/1437996-rhino-heirloom-hotfix-3809/) | no |
| 1479 | 2025-02-12 | Hotfix 38.0.10 | [Update 38#Hotfix 38.0.10](https://wiki.warframe.com/w/Update_38#Hotfix_38.0.10) | [forum](https://forums.warframe.com/topic/1438702-lavos-prime-hotfix-38010/) | no |
| 1480 | 2025-02-14 | Hotfix 38.0.11 | [Update 38#Hotfix 38.0.11](https://wiki.warframe.com/w/Update_38#Hotfix_38.0.11) | [forum](https://forums.warframe.com/topic/1438984-lavos-prime-hotfix-38011/) | yes |
| 1481 | 2025-02-20 | Hotfix 38.0.12 | [Update 38#Hotfix 38.0.12](https://wiki.warframe.com/w/Update_38#Hotfix_38.0.12) | [forum](https://forums.warframe.com/topic/1439730-lavos-prime-hotfix-38012/) | yes |
| 1482 | 2025-03-19 | Update 38.5 | [Update 38#Update 38.5](https://wiki.warframe.com/w/Update_38#Update_38.5) | [forum](https://forums.warframe.com/topic/1442589-update-385-techrot-encore/) | yes |
| 1483 | 2025-03-19 | Hotfix 38.5.1 | [Update 38#Hotfix 38.5.1](https://wiki.warframe.com/w/Update_38#Hotfix_38.5.1) | [forum](https://forums.warframe.com/topic/1443036-techrot-encore-hotfix-3851/) | yes |
| 1484 | 2025-03-20 | Hotfix 38.5.2 | [Update 38#Hotfix 38.5.2](https://wiki.warframe.com/w/Update_38#Hotfix_38.5.2) | [forum](https://forums.warframe.com/topic/1443893-techrot-encore-hotfix-3852/) | yes |
| 1485 | 2025-03-25 | Hotfix 38.5.3 | [Update 38#Hotfix 38.5.3](https://wiki.warframe.com/w/Update_38#Hotfix_38.5.3) | [forum](https://forums.warframe.com/topic/1446347-techrot-encore-hotfix-3853/) | yes |
| 1486 | 2025-03-26 | Hotfix 38.5.4 | [Update 38#Hotfix 38.5.4](https://wiki.warframe.com/w/Update_38#Hotfix_38.5.4) | [forum](https://forums.warframe.com/topic/1446837-techrot-encore-hotfix-3854/) | no |
| 1487 | 2025-03-27 | Hotfix 38.5.5 | [Update 38#Hotfix 38.5.5](https://wiki.warframe.com/w/Update_38#Hotfix_38.5.5) | [forum](https://forums.warframe.com/topic/1447225-techrot-encore-hotfix-3855/) | yes |
| 1488 | 2025-04-02 | Hotfix 38.5.6 | [Update 38#Hotfix 38.5.6](https://wiki.warframe.com/w/Update_38#Hotfix_38.5.6) | [forum](https://forums.warframe.com/topic/1448704-techrot-encore-hotfix-3856/) | no |
| 1489 | 2025-04-03 | Hotfix 38.5.7 | [Update 38#Hotfix 38.5.7](https://wiki.warframe.com/w/Update_38#Hotfix_38.5.7) | [forum](https://forums.warframe.com/topic/1448992-techrot-encore-hotfix-3857/) | no |
| 1490 | 2025-04-04 | Hotfix 38.5.8 | [Update 38#Hotfix 38.5.8](https://wiki.warframe.com/w/Update_38#Hotfix_38.5.8) | [forum](https://forums.warframe.com/topic/1449216-techrot-encore-hotfix-3858/) | no |
| 1491 | 2025-04-07 | Hotfix 38.5.9 | [Update 38#Hotfix 38.5.9](https://wiki.warframe.com/w/Update_38#Hotfix_38.5.9) | [forum](https://forums.warframe.com/topic/1449869-techrot-encore-hotfix-3859/) | no |
| 1492 | 2025-04-09 | Hotfix 38.5.10 | [Update 38#Hotfix 38.5.10](https://wiki.warframe.com/w/Update_38#Hotfix_38.5.10) | [forum](https://forums.warframe.com/topic/1450261-techrot-encore-hotfix-38510/) | yes |
| 1493 | 2025-04-17 | Hotfix 38.5.11 | [Update 38#Hotfix 38.5.11](https://wiki.warframe.com/w/Update_38#Hotfix_38.5.11) | [forum](https://forums.warframe.com/topic/1451419-techrot-encore-hotfix-38511/) | yes |
| 1494 | 2025-05-21 | Update 38.6 | [Update 38#Update 38.6](https://wiki.warframe.com/w/Update_38#Update_38.6) | [forum](https://forums.warframe.com/topic/1454869-update-386-yareli-prime/) | yes |
| 1495 | 2025-05-21 | Hotfix 38.6.1 | [Update 38#Hotfix 38.6.1](https://wiki.warframe.com/w/Update_38#Hotfix_38.6.1) | [forum](https://forums.warframe.com/topic/1455013-yareli-prime-hotfix-3861/) | no |
| 1496 | 2025-05-22 | Hotfix 38.6.2 | [Update 38#Hotfix 38.6.2](https://wiki.warframe.com/w/Update_38#Hotfix_38.6.2) | [forum](https://forums.warframe.com/topic/1455356-yareli-prime-hotfix-3862/) | no |
| 1497 | 2025-05-23 | Hotfix 38.6.3 | [Update 38#Hotfix 38.6.3](https://wiki.warframe.com/w/Update_38#Hotfix_38.6.3) | [forum](https://forums.warframe.com/topic/1455575-yareli-prime-hotfix-3863/) | no |
| 1498 | 2025-06-25 | Update 39.0 | [Update 39#Update 39.0](https://wiki.warframe.com/w/Update_39#Update_39.0) | [forum](https://forums.warframe.com/topic/1458589-update-39-isleweaver/) | yes |
| 1499 | 2025-06-26 | Hotfix 39.0.1 | [Update 39#Hotfix 39.0.1](https://wiki.warframe.com/w/Update_39#Hotfix_39.0.1) | [forum](https://forums.warframe.com/topic/1459374-pc-isleweaver-hotfix-3901/) | yes |
| 1500 | 2025-06-26 | Hotfix 39.0.2 | [Update 39#Hotfix 39.0.2](https://wiki.warframe.com/w/Update_39#Hotfix_39.0.2) | [forum](https://forums.warframe.com/topic/1459568-isleweaver-hotfix-3902/) | yes |
| 1501 | 2025-06-27 | Hotfix 39.0.3 | [Update 39#Hotfix 39.0.3](https://wiki.warframe.com/w/Update_39#Hotfix_39.0.3) | [forum](https://forums.warframe.com/topic/1459898-isleweaver-hotfix-3903/) | no |
| 1502 | 2025-07-03 | Hotfix 39.0.4 | [Update 39#Hotfix 39.0.4](https://wiki.warframe.com/w/Update_39#Hotfix_39.0.4) | [forum](https://forums.warframe.com/topic/1461121-isleweaver-hotfix-3904/) | yes |
| 1503 | 2025-07-07 | Hotfix 39.0.5 | [Update 39#Hotfix 39.0.5](https://wiki.warframe.com/w/Update_39#Hotfix_39.0.5) | [forum](https://forums.warframe.com/topic/1461749-isleweaver-hotfix-3905/) | yes |
| 1504 | 2025-07-19 | Hotfix 39.0.6 | [Update 39#Hotfix 39.0.6](https://wiki.warframe.com/w/Update_39#Hotfix_39.0.6) | [forum](https://forums.warframe.com/topic/1462984-isleweaver-hotfix-3906/) | no |
| 1505 | 2025-07-23 | Hotfix 39.0.7 | [Update 39#Hotfix 39.0.7](https://wiki.warframe.com/w/Update_39#Hotfix_39.0.7) | [forum](https://forums.warframe.com/topic/1463772-isleweaver-hotfix-3907/) | yes |
| 1506 | 2025-08-26 | Update 39.1 | [Update 39#Update 39.1](https://wiki.warframe.com/w/Update_39#Update_39.1) | [forum](https://forums.warframe.com/topic/1467163-update-391-caliban-prime/) | yes |
| 1507 | 2025-08-26 | Hotfix 39.1.1 | [Update 39#Hotfix 39.1.1](https://wiki.warframe.com/w/Update_39#Hotfix_39.1.1) | [forum](https://forums.warframe.com/topic/1467231-caliban-prime-hotfix-3911/) | no |
| 1508 | 2025-08-28 | Hotfix 39.1.2 | [Update 39#Hotfix 39.1.2](https://wiki.warframe.com/w/Update_39#Hotfix_39.1.2) | [forum](https://forums.warframe.com/topic/1467505-caliban-prime-hotfix-3912/) | yes |
| 1509 | 2025-09-02 | Hotfix 39.1.3 | [Update 39#Hotfix 39.1.3](https://wiki.warframe.com/w/Update_39#Hotfix_39.1.3) | [forum](https://forums.warframe.com/topic/1468008-caliban-prime-hotfix-3913/) | no |
| 1510 | 2025-10-15 | Update 40.0 | [Update 40#Update 40.0](https://wiki.warframe.com/w/Update_40#Update_40.0) | [forum](https://forums.warframe.com/topic/1470920-update-40-the-vallis-undermind/) | no |
| 1511 | 2025-10-15 | Hotfix 40.0.1 | [Update 40#Hotfix 40.0.1](https://wiki.warframe.com/w/Update_40#Hotfix_40.0.1) | [forum](https://forums.warframe.com/topic/1471164-the-vallis-undermind-hotfix-4001/) | no |
| 1512 | 2025-10-16 | Hotfix 40.0.2 | [Update 40#Hotfix 40.0.2](https://wiki.warframe.com/w/Update_40#Hotfix_40.0.2) | [forum](https://forums.warframe.com/topic/1471801-the-vallis-undermind-hotfix-4002/) | yes |
| 1513 | 2025-10-21 | Hotfix 40.0.3 | [Update 40#Hotfix 40.0.3](https://wiki.warframe.com/w/Update_40#Hotfix_40.0.3) | [forum](https://forums.warframe.com/topic/1473145-the-vallis-undermind-hotfix-4003/) | yes |
| 1514 | 2025-10-23 | Hotfix 40.0.4 | [Update 40#Hotfix 40.0.4](https://wiki.warframe.com/w/Update_40#Hotfix_40.0.4) | [forum](https://forums.warframe.com/topic/1473933-the-vallis-undermind-hotfix-4004/) | no |
| 1515 | 2025-10-28 | Hotfix 40.0.5 | [Update 40#Hotfix 40.0.5](https://wiki.warframe.com/w/Update_40#Hotfix_40.0.5) | [forum](https://forums.warframe.com/topic/1474626-the-vallis-undermind-hotfix-4005-40051/) | no |
| 1516 | 2025-10-29 | Hotfix 40.0.5.1 | [Update 40#Hotfix 40.0.5.1](https://wiki.warframe.com/w/Update_40#Hotfix_40.0.5.1) | [forum](https://forums.warframe.com/topic/1474626-the-vallis-undermind-hotfix-4005-40051/) | no |
| 1517 | 2025-12-10 | Update 41.0 | [Update 41#Update 41.0](https://wiki.warframe.com/w/Update_41#Update_41.0) | [forum](https://forums.warframe.com/topic/1478634-update-41-the-old-peace/) | yes |
| 1518 | 2025-12-11 | Hotfix 41.0.1 | [Update 41#Hotfix 41.0.1](https://wiki.warframe.com/w/Update_41#Hotfix_41.0.1) | [forum](https://forums.warframe.com/topic/1479283-the-old-peace-hotfix-4101/) | yes |
| 1519 | 2025-12-12 | Hotfix 41.0.2 | [Update 41#Hotfix 41.0.2](https://wiki.warframe.com/w/Update_41#Hotfix_41.0.2) | [forum](https://forums.warframe.com/topic/1480227-the-old-peace-hotfix-4102/) | yes |
| 1520 | 2025-12-16 | Hotfix 41.0.3 | [Update 41#Hotfix 41.0.3](https://wiki.warframe.com/w/Update_41#Hotfix_41.0.3) | [forum](https://forums.warframe.com/topic/1482563-the-old-peace-hotfix-4103/) | yes |
| 1521 | 2025-12-17 | Hotfix 41.0.4 | [Update 41#Hotfix 41.0.4](https://wiki.warframe.com/w/Update_41#Hotfix_41.0.4) | [forum](https://forums.warframe.com/topic/1483162-the-old-peace-hotfix-4104/) | yes |
| 1522 | 2025-12-18 | Hotfix 41.0.5 | [Update 41#Hotfix 41.0.5](https://wiki.warframe.com/w/Update_41#Hotfix_41.0.5) | [forum](https://forums.warframe.com/topic/1483603-the-old-peace-hotfix-4105/) | no |
| 1523 | 2026-01-08 | Hotfix 41.0.6 | [Update 41#Hotfix 41.0.6](https://wiki.warframe.com/w/Update_41#Hotfix_41.0.6) | [forum](https://forums.warframe.com/topic/1488098-the-old-peace-hotfix-4106/) | no |
| 1524 | 2026-01-14 | Hotfix 41.0.7 | [Update 41#Hotfix 41.0.7](https://wiki.warframe.com/w/Update_41#Hotfix_41.0.7) | [forum](https://forums.warframe.com/topic/1489292-the-old-peace-hotfix-7/) | no |
| 1525 | 2026-02-11 | Update 41.1 | [Update 41#Update 41.1](https://wiki.warframe.com/w/Update_41#Update_41.1) | [forum](https://forums.warframe.com/topic/1492778-update-411-vauban-heirloom/) | yes |
| 1526 | 2026-02-12 | Hotfix 41.1.1 | [Update 41#Hotfix 41.1.1](https://wiki.warframe.com/w/Update_41#Hotfix_41.1.1) | [forum](https://forums.warframe.com/topic/1493181-vauban-heirloom-hotfix-4111/) | no |
| 1527 | 2026-02-17 | Hotfix 41.1.2 | [Update 41#Hotfix 41.1.2](https://wiki.warframe.com/w/Update_41#Hotfix_41.1.2) | [forum](https://forums.warframe.com/topic/1493810-vauban-heirloom-hotfix-4112/) | no |
| 1528 | 2026-03-25 | Update 42.0 | [Update 42#Update 42.0](https://wiki.warframe.com/w/Update_42#Update_42.0) | [forum](https://forums.warframe.com/topic/1497698-update-42-the-shadowgrapher/) | yes |
| 1529 | 2026-03-26 | Hotfix 42.0.1 | [Update 42#Hotfix 42.0.1](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.1) | [forum](https://forums.warframe.com/topic/1498019-the-shadowgrapher-hotfix-4201-42011) | yes |
| 1530 | 2026-03-26 | Hotfix 42.0.1.1 | [Update 42#Hotfix 42.0.1.1](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.1.1) | [forum](https://forums.warframe.com/topic/1498019-the-shadowgrapher-hotfix-4201-42011) | no |
| 1531 | 2026-03-26 | Hotfix 42.0.2 | [Update 42#Hotfix 42.0.2](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.2) | [forum](https://forums.warframe.com/topic/1498750-the-shadowgrapher-hotfix-4202/) | no |
| 1532 | 2026-03-27 | Hotfix 42.0.3 | [Update 42#Hotfix 42.0.3](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.3) | [forum](https://forums.warframe.com/topic/1499118-the-shadowgrapher-hotfix-4203/) | no |
| 1533 | 2026-03-30 | Hotfix 42.0.4 | [Update 42#Hotfix 42.0.4](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.4) | [forum](https://forums.warframe.com/topic/1500079-the-shadowgrapher-hotfix-4204/) | no |
| 1534 | 2026-03-30 | Hotfix 42.0.4.1 | [Update 42#Hotfix 42.0.4.1](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.4.1) | [forum](https://forums.warframe.com/topic/1500079-the-shadowgrapher-hotfix-4204/) | no |
| 1535 | 2026-04-02 | Hotfix 42.0.5 | [Update 42#Hotfix 42.0.5](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.5) | [forum](https://forums.warframe.com/topic/1500761-the-shadowgrapher-hotfix-4205/) | no |
| 1536 | 2026-04-08 | Hotfix 42.0.6 | [Update 42#Hotfix 42.0.6](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.6) | [forum](https://forums.warframe.com/topic/1501835-voruna-prime-hotfix-4206/) | yes |
| 1537 | 2026-04-08 | Hotfix 42.0.6.1 | [Update 42#Hotfix 42.0.6.1](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.6.1) | [forum](https://forums.warframe.com/topic/1501835-voruna-prime-hotfix-4206/) | no |
| 1538 | 2026-04-09 | Hotfix 42.0.7 | [Update 42#Hotfix 42.0.7](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.7) | [forum](https://forums.warframe.com/topic/1502193-voruna-prime-hotfix-4207/) | yes |
| 1539 | 2026-04-13 | Hotfix 42.0.7.1 | [Update 42#Hotfix 42.0.7.1](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.7.1) | [forum](https://forums.warframe.com/topic/1502193-voruna-prime-hotfix-4207-42071/) | no |
| 1540 | 2026-04-27 | Hotfix 42.0.8 | [Update 42#Hotfix 42.0.8](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.8) | [forum](https://forums.warframe.com/topic/1504592-voruna-prime-hotfix-4208/) | yes |
| 1541 | 2026-05-04 | Hotfix 42.0.9 | [Update 42#Hotfix 42.0.9](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.9) | [forum](https://forums.warframe.com/topic/1505376-voruna-prime-hotfix-4209/) | yes |
| 1542 | 2026-05-06 | Hotfix 42.0.10 | [Update 42#Hotfix 42.0.10](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.10) | [forum](https://forums.warframe.com/topic/1505719-voruna-prime-hotfix-42010/) | no |
| 1543 | 2026-05-14 | Hotfix 42.0.11 | [Update 42#Hotfix 42.0.11](https://wiki.warframe.com/w/Update_42#Hotfix_42.0.11) | [forum](https://forums.warframe.com/topic/1505719-voruna-prime-hotfix-42010/) | no |
| 1544 | 2026-06-17 | Update 43.0 | [Update 43: Jade Shadows: Constellations](https://wiki.warframe.com/w/Update_43:_Jade_Shadows:_Constellations) | [forum](https://forums.warframe.com/topic/1509589-update-43-jade-shadows-constellations/) | yes |
| 1545 | 2026-06-17 | Hotfix 43.0.1 | [Update 43#Hotfix 43.0.1](https://wiki.warframe.com/w/Update_43#Hotfix_43.0.1) | [forum](https://forums.warframe.com/topic/1510149-jade-shadows-constellations-hotfix-4301/) | yes |
| 1546 | 2026-06-18 | Hotfix 43.0.2 | [Update 43#Hotfix 43.0.2](https://wiki.warframe.com/w/Update_43#Hotfix_43.0.2) | [forum](https://forums.warframe.com/topic/1510970-jade-shadows-constellations-hotfix-4302/) | yes |
| 1547 | 2026-06-19 | Hotfix 43.0.3 | [Update 43#Hotfix 43.0.3](https://wiki.warframe.com/w/Update_43#Hotfix_43.0.3) | [forum](https://forums.warframe.com/topic/1511623-jade-shadows-constellations-hotfix-4303/) | no |
| 1548 | 2026-06-23 | Hotfix 43.0.4 | [Update 43#Hotfix 43.0.4](https://wiki.warframe.com/w/Update_43#Hotfix_43.0.4) | [forum](https://forums.warframe.com/topic/1513074-jade-shadows-constellations-hotfix-4304/) | yes |
| 1549 | 2026-06-25 | Hotfix 43.0.5 | [Update 43#Hotfix 43.0.5](https://wiki.warframe.com/w/Update_43#Hotfix_43.0.5) | [forum](https://forums.warframe.com/topic/1513670-jade-shadows-constellations-hotfix-4305/) | yes |
| 1550 | 2026-06-30 | Hotfix 43.0.6 | [Update 43#Hotfix 43.0.6](https://wiki.warframe.com/w/Update_43#Hotfix_43.0.6) | [forum](https://forums.warframe.com/topic/1514654-jade-shadows-constellations-hotfix-4306/) | yes |
| 1551 | 2026-07-11 | Hotfix 43.0.7 | [Update 43#Hotfix 43.0.7](https://wiki.warframe.com/w/Update_43#Hotfix_43.0.7) | [forum](https://forums.warframe.com/topic/1516048-mesa-heirloom-hotfix-4307/) | yes |
| 1552 | 2026-07-13 | Hotfix 43.0.8 | [Update 43#Hotfix 43.0.8](https://wiki.warframe.com/w/Update_43#Hotfix_43.0.8) | [forum](https://forums.warframe.com/topic/1516479-mesa-heirloom-hotfix-4308/) | no |
| 1553 | 2026-08-12 | Update 43.5 | [Update 43#Update 43.5](https://wiki.warframe.com/w/Update_43#Update_43.5) | [forum](https://forums.warframe.com/topic/1519695-update-435-amirs-shockwave/) | yes |
| 1554 | 2026-08-12 | Hotfix 43.5.1 | [Update 43#Hotfix 43.5.1](https://wiki.warframe.com/w/Update_43#Hotfix_43.5.1) | [forum](https://forums.warframe.com/topic/1519795-amir%E2%80%99s-shockwave-hotfix-4351/) | no |
| 1555 | 2026-08-13 | Hotfix 43.5.2 | [Update 43#Hotfix 43.5.2](https://wiki.warframe.com/w/Update_43#Hotfix_43.5.2) | [forum](https://forums.warframe.com/topic/1520019-amir%E2%80%99s-shockwave-hotfix-4352/) | yes |
| 1556 | 2026-08-18 | Hotfix 43.5.3 | [Update 43#Hotfix 43.5.3](https://wiki.warframe.com/w/Update_43#Hotfix_43.5.3) | [forum](https://forums.warframe.com/topic/1520640-amir%E2%80%99s-shockwave-hotfix-4353/) | yes |
| 1557 | 2026-08-19 | Hotfix 43.5.4 | [Update 43#Hotfix 43.5.4](https://wiki.warframe.com/w/Update_43#Hotfix_43.5.4) | [forum](https://forums.warframe.com/topic/1520771-amir%E2%80%99s-shockwave-hotfix-4354/) | no |
| 1558 | 2026-09-23 | Update 44.0 | [Update 44: Iceblade of Narin](https://wiki.warframe.com/w/Update_44:_Iceblade_of_Narin) | [forum](https://forums.warframe.com/topic/1523956-update-44-iceblade-of-narin/) | yes |
| 1559 | 2026-09-24 | Hotfix 44.0.1 | [Update 44#Hotfix 44.0.1](https://wiki.warframe.com/w/Update_44#Hotfix_44.0.1) | [forum](https://forums.warframe.com/topic/1524660-iceblade-of-narin-hotfix-4401/) | yes |
| 1560 | 2026-09-28 | Hotfix 44.0.2 | [Update 44#Hotfix 44.0.2](https://wiki.warframe.com/w/Update_44#Hotfix_44.0.2) | [forum](https://forums.warframe.com/topic/1525835-iceblade-of-narin-hotfix-4402/) | yes |
| 1561 | 2026-09-30 | Hotfix 44.0.3 | [Update 44#Hotfix 44.0.3](https://wiki.warframe.com/w/Update_44#Hotfix_44.0.3) | [forum](https://forums.warframe.com/topic/1526292-iceblade-of-narin-hotfix-4403/) | yes |
| 1562 | 2026-10-07 | Update 44.1 | [Update 44#Update 44.1](https://wiki.warframe.com/w/Update_44#Update_44.1) | [forum](https://forums.warframe.com/topic/1527298-update-4410-iceblade-of-narin-the-icebind/) | yes |
| 1563 | 2026-10-08 | Hotfix 44.1.1 | [Update 44#Hotfix 44.1.1](https://wiki.warframe.com/w/Update_44#Hotfix_44.1.1) | [forum](https://forums.warframe.com/topic/1527669-iceblade-of-narin-the-icebind-hotfix-4411/) | yes |
| 1564 | 2026-10-15 | Hotfix 44.1.2 | [Update 44#Hotfix 44.1.2](https://wiki.warframe.com/w/Update_44#Hotfix_44.1.2) | [forum](https://forums.warframe.com/topic/1528620-iceblade-of-narin-the-icebind-hotfix-4412-2/) | no |
| 1565 | 2026-10-15 | Hotfix 44.1.2.1 | [Update 44#Hotfix 44.1.2.1](https://wiki.warframe.com/w/Update_44#Hotfix_44.1.2.1) | [forum](https://forums.warframe.com/topic/1528620-iceblade-of-narin-the-icebind-hotfix-4412-21/) | no |
| 1566 | 2026-10-22 | Hotfix 44.1.3 | [Update 44#Hotfix 44.1.3](https://wiki.warframe.com/w/Update_44#Hotfix_44.1.3) | [forum](https://forums.warframe.com/topic/1529796-iceblade-of-narin-the-icebind-hotfix-4413/) | yes |
| 1567 | 2026-10-27 | Hotfix 44.1.4 | [Update 44#Hotfix 44.1.4](https://wiki.warframe.com/w/Update_44#Hotfix_44.1.4) | [forum](https://forums.warframe.com/topic/1530579-iceblade-of-narin-the-icebind-hotfix-4414/) | yes |
| 1568 | 2026-10-28 | Hotfix 44.1.4.1 | [Update 44#Hotfix 44.1.4.1](https://wiki.warframe.com/w/Update_44#Hotfix_44.1.4.1) | [forum](https://forums.warframe.com/topic/1530579-iceblade-of-narin-the-icebind-hotfix-4414-44141/) | yes |
| 1569 | 2026-12-09 | Update 45 | [Update 45: Warframe: Tau](https://wiki.warframe.com/w/Update_45:_Warframe:_Tau) | [forum](https://forums.warframe.com/topic/1534598-update-45-tau/) | yes |
| 1570 | 2026-12-09 | Hotfix 45.0.1 | [Update 45: Warframe: Tau#Hotfix 45.0.1](https://wiki.warframe.com/w/Update_45:_Warframe:_Tau#Hotfix_45.0.1) | [forum](https://forums.warframe.com/topic/1534954-tau-hotfix-4501/) | yes |

## Part B. Damage-relevant changes, oldest to newest

Format: date, version, [tags], subject: change. **R** marks a change to a general rule (one that applies to many weapons or all enemies).


**2012-10-29, Update 2**

- [WEAPON] Snipetron: Snipetron nerfed, scope effects added (no numbers given)

**2012-10-30, Update 3**

- [WEAPON,MELEE] Dual Skana: Slide-roundhouse damage reduced (no numbers given)
- [FACTION] Grineer rifles: Damage dealt by Grineer rifles reduced (no numbers given)

**2012-11-02, Update 4**

- [WEAPON,MELEE] Bo Staff: Damage increased (no numbers given)

**2012-12-18, Update 5.0**

- **R** [SCALING] Enemy difficulty scaling: Enemy difficulty scaling tuned for greater challenge in deep space (no numbers given)
- **R** [ELEMENTS,STATUS] Cold damage: Cold damage now slows affected targets

**2013-01-10, Update 5.3**

- [ABILITY,DOT] Ember Fireball / Overheat: Overheat moved to 2nd ability as shield plus radial damage; Fireball attaches to target and deals damage over time
- **R** [MOD,HEALTH,SHIELDS,FORMULA] Shield/health/energy mods: Mods with shield, energy and health bonuses now stack additively
- [SCALING] Boss scaling: Boss scaling balanced for four players (no numbers given)

**2013-01-14, Update 5.4**

- [WEAPON,MOD,SHIELDS] Pistol ammo / Shield mods: Pistol ammo increased for all pistols; shield mods increased in power (no numbers given)

**2013-01-18, Hotfix 5.4.1**

- [ABILITY] Volt Overload: Fixed Overload being over- then under-powered; now also does radial damage

**2013-01-18, Hotfix 5.4.1.5**

- [MOD,CRIT] Critical damage mods: Balance changes to out-of-control critical damage mods (no numbers given)

**2013-01-23, Hotfix 5.4.2**

- **R** [MOD,FORMULA,BUGFIX] Mod stacking: Fix for multiplicative stacking in mods (work in progress)

**2013-02-05, Hotfix 6.1.2**

- [WEAPON,FIRERATE] Boltor: Faster fire rate, less damage (no numbers given)
- [WEAPON,ARMOR,MELEE] Daggers: Daggers now bypass armor

**2013-02-08, Update 6.2**

- [WEAPON,CRIT] Dual Zoren: Critical chance and critical damage increased (no numbers given)

**2013-02-15, Hotfix 6.3.1**

- [WEAPON,MELEE] Dual Skana: Damage adjustments (no numbers given)

**2013-02-19, Hotfix 6.3.4**

- [ABILITY] Rhino Radial Blast: Does more damage as it levels; also lowered base damage of Toxic Ancient cloud

**2013-02-22, Update 6.4**

- [WEAPON,FIRERATE] Lex: Less recoil, slightly higher fire rate (no numbers given)

**2013-03-22, Update 7.x Weapon Balance**

- [WEAPON,CRIT,RELOAD] Open beta weapon balance: Many weapons rebalanced (damage, crit chance 5% -> 2.5-15%, reload, pellets); weapon names stripped in source, see per-line numbers e.g. damage 16->17, 13->16, 100->115

**2013-03-28, Update 7.5**

- [ABILITY] Electric Shield: Bolt projectiles can now pass through Electric Shield

**2013-04-01, Update 7.6**

- **R** [HEALTH,SHIELDS,SCALING] Warframe stats: Health, shield and power max passively increase with level

**2013-04-03, Update 7.7**

- [SCALING,FIRERATE] Enemy damage / fire rate: Significant increase in enemy damage; fire rate of several automatic weapons reduced

**2013-04-04, Hotfix 7.7.1**

- **R** [SCALING,FIRERATE] Enemy damage curve: Increased curve of AI damage/shields at higher levels; reverts 7.7 fire rate changes

**2013-04-05, Hotfix 7.7.2**

- [ABILITY,BUGFIX] Saryn Contagion: Contagion damage fixed

**2013-04-12, Hotfix 7.7.3**

- **R** [CRIT,WEAPON] Weapon critical chance: Critical chance increased for all weapons (no numbers given)
- [MOD] Rifle mods: Rifle mods buffed closer to pistol and shotgun mods (no numbers given)
- [ABILITY] Ember Overheat: Damage reduction boosted and scales with level (no numbers given)

**2013-04-26, Update 7.9**

- **R** [WEAPON,FALLOFF] Shotguns: Damage fall-off added to all shotguns
- [WEAPON,CRIT] Grakata: Base crit chance and damage increased (no numbers given)
- [WEAPON,FIRERATE] Akimbo and Semi-Auto Pistols: Fire rate adjusted (no numbers given)
- [ABILITY,BUGFIX] Slash Dash: Fixed not dealing appropriate damage on clients; Rhino Charge and Slash Dash framerate dependency fixed

**2013-05-03, Update 7.10**

- [WEAPON,ARMOR] Snipetron: Now has Armor Piercing damage by default, slight recoil increase
- [WEAPON] Braton: Damage buffed (no numbers given)
- [HEADSHOT,ARMOR] Corpus Crewman: Headshot armor-piercing multiplier reduced

**2013-05-17, Update 7.11**

- [ABILITY,ARMOR] Rhino Skin: No longer full invincibility; up to 80% damage reduction at max mod rank
- [WEAPON,ARMOR] Ankyros: Now ignores armor
- [ABILITY] Banshee Sound Quake: Balanced to do more intended damage
- [WEAPON,MOD,BUGFIX] Projectile explosion chance: Weapon damage no longer stacks on top of weapon projectile explosion chance
- [CRIT,MELEE,BUGFIX] Glaive: Fixed Glaive not critting when thrown

**2013-05-23, Update 8.0**

- [ABILITY] Rhino Iron Skin: Damage absorption capped at 200/400/600/800 by mod rank

**2013-05-24, Hotfix 8.0.4**

- [CRIT,WEAPON] Bows: Bow crit chance fixed: 10% normal, 20% charged

**2013-06-07, Hotfix 8.0.7.1**

- [WEAPON] Dera: Damage increased (no numbers given)

**2013-06-07, Update 8.1**

- [WEAPON,BEAM] Flux Rifle: Max beam length increased

**2013-06-28, Update 8.2**

- [MOD,BUGFIX] Torid: Torid gas clouds now receive damage buffs from mods

**2013-07-04, Update 8.3**

- **R** [FACTION,ELEMENTS,FORMULA] Elemental immunities: Enemies with elemental immunities now take regular damage, multiplied for weaknesses (fire and electricity)
- [ABILITY] Rhino Stomp / Roar / Iron Skin: Stomp damage 150/300/500/700; Roar radial damage buff 10/15/25/50%; Iron Skin caps 400/600/800/1200
- [ABILITY] Volt / Mag: Overload higher damage; Shock chains; Mag Shield Polarize radial damage on shield drain

**2013-07-05, Hotfix 8.3.1**

- [ABILITY] Volt Overload: Overload DPS increased and cast time reduced

**2013-07-08, Hotfix 8.3.2**

- **R** [FORMULA,ARMOR,HEADSHOT,SHIELDS] Damage modifiers on shields: Armor and headshot modifiers no longer apply to shields

**2013-07-13, Update 9.0**

- [WEAPON,MOD,FACTION] Burston, Flux Rifle, Lanka, True Steel, Pressure Point, Reaper Prime: Burston and Flux Rifle damage/fire rate buff; Lanka damage plus serrated damage type; True Steel doubled; Pressure Point 20% base; Reaper Prime more speed/damage; Bane mods added

**2013-07-15, Hotfix 9.1.1**

- [MOD,FORMULA,BUGFIX] Rifle Amp Aura: Stacking buff 45% reduced to 27% (4.5% base); also Sobek damage buff

**2013-07-16, Hotfix 9.1.4**

- [WEAPON,RELOAD] Sobek: More damage, longer reload

**2013-07-19, Update 9.2**

- [MOD,BUGFIX] Seeker / Seeking Force: Puncture amount now increases every level instead of every other level

**2013-07-26, Update 9.3**

- [ABILITY] Ash Bladestorm: Deals increasing damage as it levels

**2013-07-26, Hotfix 9.3.2**

- [SHIELDS,BUGFIX] Enemy shields: Fixed enemy shields being bypassed on large damage amounts

**2013-08-12, Hotfix 9.5.2**

- [WEAPON,MELEE,MOD] Orthos Prime: Slightly faster, higher base damage, longer reach (no numbers given)

**2013-08-14, Hotfix 9.5.3**

- [MOD,ELEMENTS] Pistol Armor Piercing / melee electrical mod: Pistol Armor Piercing mod buffed; melee electrical damage mod up to 10% from 5%

**2013-08-30, Update 9.7**

- [WEAPON,FIRERATE] Miter: Increased fire rate, higher charge damage, charged shots pierce targets
- [MOD,BUGFIX] Puncture mods: Fixed Puncture mods not working correctly on projectile weapons

**2013-09-03, Hotfix 9.7.3**

- [WEAPON,CRIT,BUGFIX] Strun Wraith: Crit chance corrected 50% -> 20%

**2013-09-03, Update 9.8**

- [ABILITY,DOT] Ember powers: Fireball DOT fixed and damage increased; Overheat now offensive with more damage, strength mods apply; Fire Blast scaling fixed
- [ABILITY] Mag / Trinity / Nyx abilities: Mag Pull damage up, Shield Polarize radial damage scales with rank, Bullet Attractor damage multiplier; Trinity Link now damage reduction; Energy Vampire damages target; Nyx Absorb base damage up
- [FORMULA,ARMOR] Embedded projectile damage: Embedded projectiles get a damage radius and their damage is now affected by armor
- [FORMULA,BUGFIX] Thunderbolt / explosive damage: Fixed explosive damage trumping impact damage; projectile damage applies first, then explosion chance is checked; also fixed radial projectiles not hitting all valid targets

**2013-09-09, Hotfix 9.8.4**

- [ABILITY,BUGFIX] Ember World on Fire / Fire Blast: World on Fire inconsistent host/client damage fixed; Fire Blast no longer damages teammates

**2013-09-13, Update 10.0**

- [MOD,MELEE,CRIT] New mods (Finishing Touch, Berserker, Fired Up, Provoked): Finishing Touch: more damage to knockdown enemies; Berserker: crit raises melee speed; Fired Up: sentinel fire damage grows while firing; Provoked: damage up while downed
- [ABILITY,SHIELDS,BUGFIX] Banshee Sonar: Fixed Sonar not applying damage multipliers to shields

**2013-09-14, Hotfix 10.0.1**

- [WEAPON,CRIT,BUGFIX] Grakata / Miasma: Grakata crit rate buffed (no numbers); Saryn Miasma damage fixed

**2013-09-14, Hotfix 10.0.3**

- [WEAPON] Ignis: More damage (no numbers given)

**2013-09-17, Hotfix 10.0.4**

- [SCALING] Lephantis Golem: Larger damage radius for grenade and gun attacks, reduced max incoming damage per second, slight health bump, higher damage output

**2013-09-24, Hotfix 10.1.2**

- [MOD,BUGFIX] Serration on Torid: Fixed Serration not affecting Torid damage

**2013-10-09, Update 10.3**

- [ARMOR,ELEMENTS,BUGFIX] Torid: Torid elemental damage now affected by armor; gas cloud damage radius fixed to match visible cloud

**2013-10-16, Update 10.4**

- [MOD] Corrupted recoil mod: Negative recoil effect changed to damage spread increase

**2013-10-23, Update 10.5**

- [MOD] Magnum Force: Changed from damage/recoil to damage/accuracy trade-off; now works with Acrid

**2013-11-06, Update 10.7**

- [WEAPON,RELOAD] Vectis: Removed 0.25s delay on auto reload

**2013-11-20, Update 11.0**

- **R** [FORMULA,ELEMENTS,STATUS] Damage Model 2.0: New damage system introduced: new Slash, Toxic, Impact and Status mods; stun chance mods become Status Effect mods; Sentinels get default armor
- [DOT,BUGFIX] Acrid / Miasma: Fixed Acrid not dealing damage over time and Miasma not applying DOT

**2013-11-21, Hotfix 11.0.1**

- [WEAPON,CRIT,BUGFIX] Acrid, Sobek, Gorgon, Kraken: Acrid damage up; Sobek crit fixed from unintended 50%; Gorgon crit adjusted; Kraken no longer deals 0 damage
- [ABILITY,STATUS] Trinity Link: Link now prevents procs (may still occur on the Link target)

**2013-11-21, Hotfix 11.0.2**

- [WEAPON] Sweeper: Damage reduced (no numbers given)

**2013-11-22, Hotfix 11.0.3**

- [WEAPON,CRIT,STATUS] Soma / Jaw Sword: Soma crit and status chance buffed; Jaw Sword proc chance 50% -> 10%
- [STATUS,FIRERATE,BUGFIX] Proc damage: Fixed high fire rate weapons dealing procs with 0 damage; Puncture Depth mods buffed

**2013-11-22, Hotfix 11.0.4**

- [WEAPON,ELEMENTS,STATUS] Flux Rifle / Boar Prime: Flux Rifle no longer pure Slash; Boar Prime proc chance lowered

**2013-11-25, Hotfix 11.0.6**

- **R** [FACTION,FORMULA] Robotic resistance table: Robotic enemies no longer have Puncture/Impact entries, neutral to them; Corpus Spacemen now flesh, Rollers robotic

**2013-11-27, Update 11.1**

- [MOD,BUGFIX] Puncture mods: Dual stat Puncture mod now increases existing puncture damage as intended
- [SCALING] Survival scaling: Survival enemy level scaling changed; Alad V level cap raised

**2013-11-29, Hotfix 11.1.2**

- **R** [ELEMENTS,MOD,BUGFIX] Elemental combining: Fixed equipping 2 mods of the same element corrupting compound types

**2013-12-04, Update 11.2**

- [ARMOR,HEALTH] Warframe base armor: Armor buffed e.g. Ash/Excalibur/Loki/Mag/Nekros/Nova 50 -> 65, Frost/Rhino 150 -> 190, Saryn 125 -> 155, Valkyr 200 -> 300, Banshee/Ember/Nyx/Trinity/Volt 10 -> 15, Vauban 40 -> 50
- [STATUS,DOT] Viral proc on Captain Vor: Viral proc now does viral DOT instead of max health reduction on Vor

**2013-12-06, Hotfix 11.2.1**

- [WEAPON,ELEMENTS] Brakk: Damage slanted towards impact

**2013-12-12, Update 11.3**

- **R** [FACTION,FORMULA] Enemy resistances: All enemy resistances expanded, more resistance types and redistribution of damage types among enemies
- **R** [STATUS,FORMULA] Elemental procs: Elemental procs now also deal damage scaled to the weapon used
- [WEAPON,CRIT,STATUS] Grakata, Boltor, Bolto, Tigris, Lanka: Grakata damage 9 -> 11 plus more proc/crit; Boltor damage 18 -> 25 plus crit; Tigris 35-45 per pellet; Lanka puncture by default
- [WEAPON,MELEE,SLAM,ELEMENTS] Heat Dagger / Dual Heat Swords / Amphis: Heat melee deal Fire on charge attacks and ground slams; Amphis deals Electricity on ground slams
- **R** [MOD,AOE,BUGFIX] Projectile embed/radial damage: Fixed embedded and radial projectile damage not being affected by damage mods

**2013-12-13, Hotfix 11.3.1**

- [FACTION,ELEMENTS] Grineer resistances: Grineer more weak to Corrosive, more resistant to Magnetic

**2013-12-13, Hotfix 11.3.2**

- **R** [FORMULA,FACTION,ARMOR,BUGFIX] Damage table: Damage table simplified: bonuses reduced to 3 per type, resistances to 2 per type and decreased; armor resistances no longer make enemies immune; fixed 1 damage vs armored resisting enemies

**2013-12-13, Hotfix 11.3.3**

- **R** [ARMOR,FORMULA,BUGFIX] Armor resistances: Fixed armor resistances stacking onto health; now applied to armor value only; Infested resistances toned down
- [FIRERATE,MOD,BUGFIX] Continuous fire weapons: Fire-rate mods now actually increase damage output and ammo use for continuous weapons (Flux, Synapse)

**2013-12-19, Update 11.5**

- **R** [SCALING,ARMOR,HEALTH,SHIELDS] Enemy scaling curves: Armor/shield/health/damage curves modified: less bullet sponge, armor curve radically dropped, health and shields slightly dropped, damage output up
- [ABILITY,ELEMENTS,STATUS] Ember / Saryn / Valkyr powers: Fireball 100% fire proc direct, 50% radial; Accelerant fire damage amplifier; Fire Blast 100% fire proc; Saryn Venom viral, Miasma corrosive with more damage; Hysteria lifesteal
- [WEAPON,FIRERATE,RELOAD,COMPANION] Sentinel weapons: Now respond to fire-rate, magazine-size and reload-time mods

**2013-12-20, Hotfix 11.5.2**

- [WEAPON,STATUS] Eviscerator: Bleed proc chance halved
- [ABILITY,BUGFIX] Ember Fireball / Accelerant: Fixed Fireball rank 4 not doing AoE on hit; Accelerant not increasing fire damage vs shields

**2013-12-21, Hotfix 11.5.3**

- **R** [MOD,ELEMENTS,AOE,BUGFIX] Elemental mods on splash/embed: Fixed elemental mods not applying to splash and embed damage of projectiles (Stug, Ogris, Torid, Penta); major buff to elemental weapons

**2013-12-22, Hotfix 11.5.4**

- [AOE,BUGFIX] Radial damage on clients: Fixed radial damage broken for clients (Molecular Prime, Ogris)

**2014-01-08, Update 11.6**

- **R** [SCALING] Endless Defense scaling: High-level scaling changed: wave 100 enemies now around level 200 instead of ~8000; stagger only on big hits with higher threshold

**2014-01-10, Hotfix 11.6.1**

- [SCALING] Defense scaling: Enemy levels in Defense scale harder at waves 70+

**2014-01-15, Update 11.7**

- **R** [STATUS,FIRERATE,FORMULA] Continuous fire weapons status: Proc/status for continuous fire weapons now determined per second (Arsenal shows Status per second)

**2014-01-17, Hotfix 11.7.3**

- [FIRERATE,FORMULA] Continuous fire weapons: Damage now applied initially at 0.1s instead of 0.33s

**2014-01-29, Hotfix 11.9.1**

- [WEAPON] Akmagnus: Base damage halved 88 -> 44

**2014-01-30, Hotfix 11.9.2**

- [WEAPON,CRIT,STATUS] Akmagnus: Proc chance up to 25%, crit chance up to 25%, crit multiplier up to 2

**2014-02-05, Update 12.0**

- [ARMOR,ABILITY] Valkyr / Frost / Saryn: Valkyr base armor 600; Hysteria uses weapon damage and crit; Frost Snowglobe health 1500/2500/3000/3500, Ice Wave forces chill; Avalanche more damage; Moult radial damage on death
- [WEAPON,CRIT,STATUS] Bows and various weapons: Bows +1/3 damage and charged arrows innate puncture; Embolist, Tigris, Hek, Vulkar, Latron, Flux Rifle damage/proc buffs; Deth Machine Rifle 5% crit
- [MOD,HEALTH] Auras and resistance mods: Steel Charge +5% damage/level; Physique +3% health/level; damage resistance mods buffed 2% -> 10% per level
- [HEADSHOT,FACTION] Corpus Crewmen helmets: Helmets destroyed after taking damage, exposing head for headshots

**2014-02-06, Hotfix 12.0.1**

- [STATUS,MULTISHOT,BUGFIX] Multi-pellet status: Fixed status chance for multi-pellet projectile weapons (Drakgoon, Detron); also fixed magazine capacity mods doing nothing

**2014-02-10, Hotfix 12.0.5**

- [ABILITY,BUGFIX] Zephyr Dive Bomb: Fixed Dive Bomb not dealing damage

**2014-02-19, Update 12.2**

- [WEAPON,STATUS] Eviscerator: Damage and proc rate changed (no numbers given)

**2014-03-05, Update 12.4**

- [MOD,ABILITY,HEADSHOT] Accelerated Blast / Nullstar: Accelerated Blast puncture bonus corrected (was 22% vs listed 15%) plus other physical mods; Nova Nullstar radial can hit weak points

**2014-03-12, Hotfix 12.4.5**

- [ABILITY,ARMOR] Frost Snowglobe: Health = 1500/2500/3000/3500 + Armor x 5, invulnerability 1-4s, grows with damage received

**2014-03-26, Update 12.6**

- [WEAPON,MELEE,BUGFIX] Deconstructor (Helios): Fixed damage type so melee mods affect it; Stalker health scaling fixed (was stuck at 450)

**2014-04-09, Update 13.0**

- **R** [FORMULA,MELEE,COMBO] Melee 2.0: Melee overhaul with combo system raising melee damage with consecutive hits; new channeling mods
- [FACTION,ELEMENTS] Prosecutors: Each Prosecutor vulnerable to one primary element; not susceptible to combined elements

**2014-04-10, Hotfix 13.0.1**

- [WEAPON] Dakra Prime / Cronus / Hate: Dakra Prime and Cronus damage reduced, Hate damage increased (no numbers)

**2014-04-17, Hotfix 13.0.6**

- [MELEE,MOD,BUGFIX] Energy Channel: Fixed Energy Channel not increasing melee damage after channeling used

**2014-04-23, Update 13.1**

- [ABILITY,BUGFIX] Rhino Charge Specter: Fixed Rhino Charge dealing no damage (Specter)

**2014-05-14, Update 13.3**

- [ABILITY,STATUS,COMBO] Ash abilities: Shuriken and Bladestorm now force bleed proc; Bladestorm damage multiplied by combo multiplier
- **R** [MELEE,COMBO,FORMULA] Melee finishers: Finisher damage now a multiple like ground hits (damage type used for calc changed)

**2014-05-15, Hotfix 13.3.1**

- [MULTISHOT,BUGFIX] Angstrum: Fixed multishot mods not giving chance of extra rocket

**2014-05-21, Update 13.4**

- [ABILITY,AOE] Nova Molecular Prime: Explosion radius 6/7/8/10 m; slow 0.9/0.8/0.75/0.7 of normal speed, scales with strength

**2014-05-28, Update 13.5**

- **R** [CRIT,FORMULA] Red crits: Crit chance above 100%: guaranteed crit plus red crit chance from remainder (e.g. 125% = 1 crit + 25% red crit)
- [WEAPON,ABILITY] Miter / Fatal Attraction: Miter base damage, charged shot speed and proc chance up; Fatal Attraction range and damage up at ranks 4-5

**2014-05-30, Hotfix 13.5.1**

- [ABILITY,STATUS,BUGFIX] Ash Bladestorm: Fixed Bladestorm not forcing bleed proc; no longer guaranteed kill on Zanuka and Grustrag 3

**2014-05-30, Hotfix 13.5.2**

- [ABILITY,COMBO,BUGFIX] Bladestorm clones: Clone attacks now count towards combo counter; melee after Bladestorm fixed

**2014-06-04, Update 13.6**

- [ABILITY,MOD,BUGFIX] Bladestorm clones: Clone damage now amplified by power strength mods (Intensify, Blind Rage); Lanka damage fix

**2014-06-13, Hotfix 13.7.2**

- [ABILITY,ELEMENTS] Nyx Absorb: Absorb now resists magnetic damage to stop endless damage chaining

**2014-06-23, Hotfix 13.8.4**

- [MOD] Toxic Resistance Aura: Set to 2.5% per level

**2014-06-25, Update 13.9**

- [ABILITY,MOD,FORMULA] Volt Shield: Volt Shield damage multiplier returned to normal, calculated once; multiple shields no longer stack the multiplier
- [FACTION,ELEMENTS] Prosecutors: Overall damage resistances of Prosecutors slightly reduced

**2014-07-09, Hotfix 13.9.2**

- [ABILITY,BUGFIX] Nyx Absorb: Fixed absorbing inordinate damage by toggling Absorb rapidly

**2014-07-18, Update 14.0**

- **R** [HEALTH,SCALING] Enemy health cap: Enemy health no longer capped at 65535
- [EXIMUS,SCALING] Eximus/Leader spawn: Eximus/Leader spawn scaling added to Defense missions
- [ABILITY,COMBO,STATUS] Valkyr Hysteria / Saryn Molt: Hysteria affected by melee combo counter bonuses; Molt removes procs and status when cast
- [FACTION,ELEMENTS,BUGFIX] Prosecutors / Infested Ancients: Prosecutors fixed to high mitigation rather than full invulnerability to 3 of 4 elements; Toxic Ancients poison resistant; Healing Ancients reduce ally damage taken; Disruptor Ancients reduce radial/power damage to allies
- [AOE,BUGFIX] Client radial damage: Fixed clients taking and dealing double damage with radial weapons and abilities
- [MULTISHOT,BUGFIX] Ogris: Fixed multishot mods making Ogris rockets pass through enemies dealing no damage

**2014-07-22, Hotfix 14.0.6**

- [FACTION] Mutalist Osprey: Charge every 8s instead of 4s; charge and poison cloud damage reduced 50%

**2014-07-24, Hotfix 14.0.8**

- [COMPANION,MOD] Kubrow Hunt mod: Hunt now scales with damage mods; base damage reduced to compensate
- [FACTION,ARMOR] Feral Kubrow / Lephantis / Zanuka: Feral Kubrow armor and charge damage reduced; Lephantis and Zanuka damage reduced

**2014-07-26, Hotfix 14.0.9**

- [COMPANION,BUGFIX] Kubrow finishers: Fixed Kubrow finishers dealing double damage

**2014-07-30, Hotfix 14.0.11**

- [WEAPON,FORMULA] Dark Sector weapon multipliers: Dark Sector damage multipliers: Boltor 2.0 -> 0.75, Acrid 1 -> 0.25, many others normalized (Dark Sector conflict only)

**2014-08-01, Hotfix 14.1.2**

- [DOT] Poison Gas hazard: New Infested Mobile Defense poison gas hazard deals damage over time

**2014-08-02, Hotfix 14.1.3**

- [ABILITY,BUGFIX] Volt Shield: Fixed Volt Shield not amplifying damage of client projectiles

**2014-08-06, Hotfix 14.1.4**

- [ABILITY,HEADSHOT,BUGFIX] Banshee Sonar: Fixed weak spot damage amplification not removed after ability ends

**2014-08-13, Update 14.2**

- [WEAPON,CRIT,RELOAD] Lanka, Vectis, Vulkar, Acrid, Attica, Snipetron: Lanka normal 50 -> 100 dmg, crit mult 1.5x -> 2x, charged 250 -> 300 and crit chance 20% -> 25%; Vectis 175 -> 225, proc 5% -> 30%, reload 1 -> 0.85; Vulkar 145 -> 200; Acrid 20 -> 35; Attica 100 -> 125
- [WEAPON,STATUS,CRIT,AOE] Torid / Snipetron / Launchers: Torid impact 15% proc, cloud 10% crit, 2x crit mult, 40 DPS, radius 1.75m -> 3m; Snipetron damage 100 -> 125, puncture depth added; launcher ammo capacity cut (Ogris 540 -> 20); launchers use Sniper ammo
- [MOD,ABILITY,BUGFIX] Mirage Eclipse / Molecular Prime / Antimatter Drop: Fixed Eclipse bonus not applying to all damage types (e.g. Penta explosion); Molecular Prime bonuses fixed on clients; Antimatter Drop damage fixed

**2014-08-21, Hotfix 14.2.3**

- [ABILITY,BUGFIX] Trinity Blessing: Fixed inconsistent damage reduction value across affected targets

**2014-08-28, Update 14.5**

- [ABILITY,STATUS,ARMOR] Oberon abilities: Oberon base armor 150; Smite forces radiation proc on target and puncture on all hit; Hallowed Ground blocks procs and gives allies +5/10/15/20% armor; Reckoning forces radiation proc
- [COMPANION,CRIT,MOD,BUGFIX] Sentinel weapons: Fixed crit damage and crit chance not being increased by mods for Sentinel weapons

**2014-09-03, Hotfix 14.5.2**

- [WEAPON,CRIT,STATUS] Torid / Glaxion: Torid ammo 60, crit chance 15%, proc chance 20%, Firestorm now affects gas clouds; Glaxion ammo use and crit improved

**2014-09-11, Update 14.6**

- [WEAPON,STATUS] Glaxion: Proc chance increased (no numbers given)

**2014-09-17, Update 14.7**

- [ABILITY] PvP Bladestorm: PvP only: Bladestorm multiplier 0.5 -> 0.25 (previous hotfix raised it 0.1 -> 0.5)

**2014-09-18, Hotfix 14.7.2**

- [SCALING] Sprag and Ven'kra: Charge and melee attack damage now scales with mission enemy level

**2014-09-20, Hotfix 14.7.4**

- **R** [MOD,FALLOFF,BUGFIX] Damage falloff: Fixed buffs (Blaze, Point Blank) not counted in damage at maximum falloff range for shotguns
- [MULTISHOT,BUGFIX] Buzlok: Fixed multishot causing extra homing beacon

**2014-10-01, Update 14.9**

- [MOD] Dead Eye Aura: Restricted to snipers, max 35% damage increase
- [MELEE,SLAM,BUGFIX] Melee finishers / Hysteria: Fixed Hysteria not reverting melee finishers; Jat Kittag ground slam fix

**2014-10-08, Update 14.10**

- [COMPANION,SHIELDS,MOD] Sentinel Sanctuary: Now up to rank 10 for 600 total shield, amplified by Redirection
- **R** [CRIT,AOE,FORMULA] Radial explosion crits: Critical chance logic now allowed on radial explosions (fixes Torid gas cloud unable to crit)

**2014-10-15, Hotfix 14.10.3**

- [MELEE,STANCE] Pointed Wind: Default speed of Dagger attacks with Pointed Wind increased

**2014-10-24, Update 15.0**

- [MOD,STATUS,FIRERATE,CRIT] New corrupted and proc-time mods: Added Weapon Proc Time mods; corrupted fire-rate/damage (Vile Acceleration, Anemic Agility, Frail Momentum) and crit/fire-rate (Critical Deceleration, Creeping Bullseye) mods
- [MOD,ABILITY] Syndicate augment mods: Augments added e.g. Fireball Frenzy, Freeze Force, Smite Infusion, Venom Dose, Shock Trooper add elemental damage to allies; Furious Javelin melee damage; Neutron Star; Tesla Link slash
- [MOD,WEAPON,STATUS,CRIT,MULTISHOT] Syndicate weapon mods: Toxic Sequence +50% status duration; Gilded Truth +20% fire rate; Justice Blades +25% melee dmg; Deadly Sequence +50% crit chance; Scattered Justice +50% multishot; Bright Purity +25% dmg; Shattering Justice/Entropy Burst +5% status
- [ABILITY,STATUS] Ancient Disruptors / Excalibur Radial Javelin: Ancient Disruptor forced magnetic proc now 10% chance; Radial Javelin hits all enemies in radius, stuns survivors
- [AOE] Arc Traps: Arc Trap radius 11 m -> 8 m; spawn only at enemy level 10+
- [ABILITY,STATUS,BUGFIX] Vauban Bounce / Ember Accelerant: Fixed Bounce dealing 0 magnetic damage; Accelerant fire bonus on clients; Hallowed Ground proc immunity overlap

**2014-10-24, Hotfix 15.0.1**

- [ABILITY,BUGFIX] Zephyr Divebomb / Corvette: Fixed Divebomb damage output; Corvette damage output fixed (was too large)

**2014-10-24, Hotfix 15.0.3**

- [MOD,MULTISHOT,BUGFIX] Scattered Justice (Hek): Fixed Hek syndicate mod giving 500% multishot instead of 50%

**2014-10-27, Hotfix 15.0.5**

- [ABILITY,MOD] Mirage Hall of Mirrors augment: Augment damage stacks on Hall of Mirrors clones limited to 10

**2014-10-28, Hotfix 15.0.7**

- [WEAPON,BUGFIX] Opticor: Fixed charge damage multiplier not working

**2014-11-05, Update 15.1**

- [MOD,STATUS] Shattering Justice / Entropy Burst / Dual Stat mods: Sobek and Supra mods changed to max +20 additive base status chance; dual stat mod status displayed as base status chance
- [WEAPON,MELEE,CRIT] Melee weapon rebalance: Gram 45 -> 100 dmg, 15% status, 15% crit; Galatine 45 -> 125; Scindo Prime 85 -> 130, crit 20%, 2x; Jat Kittag 80 -> 130, crit 15%, 2x; Magistar 50 -> 80, crit 20%; Fragor 55 -> 115; Scindo 55 -> 100, crit 15%
- [MOD,SHIELDS] Energy Inversion: Max shield capacity bonus +20% -> +80%
- [FIRERATE,BUGFIX] Burst weapons: Fixed burst weapons fire rate being frame-rate dependent; also fixed Opticor headshots on Crewman in Bastille

**2014-11-06, Hotfix 15.1.1**

- [MELEE,BUGFIX] Stealth finishers: Fixed stealth finishers being far less effective than intended

**2014-11-13, Update 15.2**

- [MOD,FIRERATE,BUGFIX] Gilded Truth: Now provides multiplier 1.2 instead of 0.2
- [ELEMENTS] Element names: Fire/Poison/Freeze entries renamed Heat/Toxin/Cold (naming only)
- [ABILITY,DOT] Nyx Mind Control / Vauban Tesla Link: Mind-controlled targets take no friendly damage until ability ends, then accumulated damage applied at once; Tesla Link beam now deals Slash

**2014-11-14, Hotfix 15.2.1**

- [MOD,FIRERATE,BUGFIX] Gilded Truth: Fixed giving higher fire rate than intended; now up to 80% max
- [WEAPON] Velocitus: Small damage buff plus sphere sweep on shot

**2014-11-20, Update 15.3**

- [WEAPON,AOE,BUGFIX] Elytron Warhead: Fixed damage and radius not increasing when ranked up

**2014-11-25, Hotfix 15.3.3**

- [WEAPON,BUGFIX] Corvas: Fixed charge shot having no additional damage

**2014-11-27, Update 15.5**

- [ABILITY,AOE] Frost Freeze / Ember Fire Blast: Freeze now has AoE on impact; Fire Blast fixed to damage over time instead of once
- [ABILITY,BUGFIX] Rhino Charge Ironclad: Fixed Charge explosion not damaging under Ironclad and strength mods double-applying

**2014-11-28, Hotfix 15.5.3**

- [ABILITY,MOD,BUGFIX] Mesa Shatter Shield: Fixed leveling and strength mods making damage reduction less effective

**2014-12-01, Hotfix 15.5.5**

- [WEAPON,BEAM,CRIT] Redeemer: Base slash 40 -> 60, gunshot 15 -> 30
- [WEAPON,BEAM,CRIT,ELEMENTS] Gammacor / Synoid Gammacor: Beam damage/fire rate up, ammo use down; Synoid 210 magnetic, mag 75, crit 2x/10%; Gammacor 50 magnetic, mag 50, crit 1.5x/5%
- [WEAPON,CRIT,FIRERATE] Paracyst: Burst fire rate 200 -> 500, crit chance 5%, crit multiplier 1.5 -> 2.0
- [FIRERATE,BUGFIX] Fire rate display: Fixed weapons with fire rate below 1 not showing mod stat changes

**2014-12-02, Hotfix 15.5.6**

- [FIRERATE,MOD,BUGFIX] Charged weapons: Fixed incorrect fire rate calculation for charged weapons with fire rate mods

**2014-12-03, Hotfix 15.5.7**

- [WEAPON,STATUS,CRIT,FIRERATE] Unnamed weapon: Physical damage 25 -> 35, status 10% -> 20%, crit mult 1.5 -> 2.0, more fire rate, magazine 50 -> 75, ammo 375 (weapon name stripped)

**2014-12-05, Hotfix 15.5.8**

- [ABILITY,HEALTH,FORMULA] Trinity Energy Vampire: Damage now direct-to-health ignoring armor, scales off HP only (current or 1/4 max, whichever greater), min 5 HP per pulse

**2014-12-11, Update 15.6**

- [MOD,ABILITY,ARMOR] Augment mods batch: Seeking Shuriken -35/45/55/70% armor; Abating Link -15/20/25/30% armor; Mind Freak +60/120/200/300% damage; Shocking Speed 75-175 electric with proc; Iron Shrapnel 40-100% HP as puncture; Rift Torrent +5-20% multiplier per enemy
- [MOD,WEAPON] Ammo mutation mods: Rifle, Arrow, Shotgun, Sniper ammo mutation mods max rank 3 -> 5
- [FACTION,ELEMENTS] Tar-Mutalist MOA: Damage type Radiation -> Corrosive, tar DOT lowered
- [WEAPON,TAU] Velocitus (Archwing): Magnetic damage 500 -> 1200, crit multiplier 2 -> 3; Archwing crit chance mods buffed

**2014-12-12, Hotfix 15.6.2**

- [HEALTH,SHIELDS,SCALING] Archwing stats: Archwing shield/health upgrades scale with level

**2014-12-17, Update 15.7**

- [WEAPON] Kohm: Damage 15 -> 25, lower ammo consumption

**2014-12-19, Hotfix 15.7.2**

- [MOD,FIRERATE] Tainted Shell / Critical Deceleration: Fire-rate penalty reduced to avoid negative fire rates on shotguns
- [WEAPON,TAU] Velocitus: Damage 1200 -> 1800
- [ABILITY,BUGFIX] Nova Antimatter Drop: Fixed some weapons not adding damage; puncture weapons registering too many hits

**2015-01-08, Update 15.9**

- [ABILITY,COMBO,BUGFIX] Excalibur Slash Dash / Radial Javelin: Slash Dash gains melee combo counter; fixed Radial Javelin doing 2x damage when cast by clients

**2015-01-15, Update 15.10**

- **R** [OVERGUARD,SHIELDS,FORMULA] Overshields: Overshields introduced: extra layer above shields that must be depleted first; gained from shield restores at full shields, no regen; Shield Transference converts drained shield into overshield capped at 1200
- [WEAPON,FIRERATE] Kohm: Full-auto fire rate reduced, projectile damage boosted to compensate (no numbers)
- [MOD,BUGFIX] Fluctus elemental mods: Fixed elemental damage mods not increasing Fluctus damage

**2015-01-16, Hotfix 15.10.1**

- [WEAPON,STATUS,FIRERATE] Panthera: Secondary slash 75 -> 225, higher status chance, secondary fire rate 150 -> 200, staggers on impact
- [MOD,ABILITY] Hall of Malevolence: Clone damage +5% per kill up to +50%; now based on modded rather than unmodded damage basis changed
- [STATUS,OVERGUARD,SHIELDS,BUGFIX] Magnetic proc / overshields: Fixed magnetic procs erasing overshields and magnetic damage going through normal shields

**2015-01-21, Update 15.11**

- [ABILITY,ARMOR] Ember: Base armor 100 (125 Prime); Fire Blast adds growing wall of fire

**2015-01-22, Hotfix 15.11.1**

- [ABILITY,STATUS] Ember World on Fire: Increased chance to proc fire, scaled by strength mods

**2015-01-30, Update 15.12**

- [ABILITY,COMPANION] Shadows of the Dead: Shadow damage x2.5 and health x2 at max rank
- [MELEE,BUGFIX] Finisher damage multipliers: Fixed some weapons not using correct damage multiplier for finishers

**2015-02-05, Update 15.13**

- **R** [MELEE,FORMULA] Finisher damage: Finisher damage scales with weapon rank and enemy level; stealth finisher capped at 8x for max rank melee
- [MOD,ELEMENTS] Deep Freeze, North Wind, Shocking Touch: Elemental mods now give up to 90% damage to match others
- [ABILITY,MOD] Ember Fire Blast / Augments: Fire Blast initial radial removed, damage and heat proc now on expanding shockwave; Furious Javelin damage bonus up; some augments duration 24 -> 40s and damage 125% -> 100%
- [WEAPON,SCALING] Wyrmius / Kohm / enemies: Ratka Ballistica crit 15 -> 20 on charge, 5 Slash 5 Impact 90 Puncture; Kohm max 5 pellets; Tar-Mutalist MOA, Sapping Osprey, Infested Alad V damage scales with level
- [WEAPON,DOT,BUGFIX] Torid: Fixed Torid not dealing DOT to directly impacted target; Mirage Eclipse HUD display capped issue fixed

**2015-02-05, Hotfix 15.13.1**

- [WEAPON,STATUS,BUGFIX] Torid: Restored Torid 20% base status chance

**2015-02-10, Hotfix 15.13.7**

- [FIRERATE,BUGFIX] Single-shot weapons: Fixed single-shot weapons lacking default fire rate

**2015-02-12, Update 15.14**

- [SCALING,HEALTH,ARMOR,SHIELDS] Defense pod scaling: Defense pod health fixed to max of node level range; Mobile Defense pods scale with level, shields/armor matched to Defense pods

**2015-02-18, Hotfix 15.15.0.1**

- [WEAPON,ELEMENTS] Rakta Ballistica: Uncharged bolt 30 damage: 15 Puncture, 7.5 Impact, 7.5 Slash

**2015-02-25, Update 15.16**

- [WEAPON] Aklato / Rakta Ballistica / Sicarus Prime: Aklato damage 12 -> 18; Rakta charged bolt 100 -> 300, uncharged 25 -> 75; Sicarus Prime ammo 20 -> 21
- [ABILITY,MOD,STATUS] Rising Storm / Piercing Roar: Blade Storm melee multiplier lasts 100% longer; Piercing Roar gives puncture proc within 25 m

**2015-03-19, Update 16.0**

- [ABILITY,MOD,ARMOR] Chroma / Fracturing Crush / Afterburn: Chroma Vex Armor scales armor/weapon damage; Fracturing Crush -50% armor 7s; Afterburn 100 dmg per second up to 500
- [MOD,ELEMENTS] Cold damage mods: Drain increased to 11 to match other elemental mods
- [WEAPON] Synoid Gammacor: Magazine capacity reduced

**2015-03-20, Hotfix 16.0.1**

- [MOD] Arcane enhancements: Arcane enhancements introduced for helmets/syandanas

**2015-03-23, Hotfix 16.0.3**

- [ABILITY,BUGFIX] Trinity Well of Life: Fixed unintended damage to certain enemies

**2015-03-25, Update 16.1**

- [HEADSHOT,BUGFIX] Headshot multiplier: PvP only: all weapons 2x headshot crit multiplier

**2015-03-26, Hotfix 16.1.3**

- **R** [STATUS,FORMULA] Proc resistance: Proc resistance now rolled once for all proc types simultaneously (50% resist both or none, not each separately)
- [FACTION,ABILITY] Corpus Nullifiers: Nullifiers now immune only to ability damage, not all radial damage
- [AOE,BUGFIX] Detonation projectiles: Fixed detonation projectiles not dealing damage for clients

**2015-04-01, Update 16.2**

- [MOD,ABILITY] Capacitance / Eternal War: Capacitance converts 3% damage to shields; Eternal War +1.25s Warcry per melee kill
- [ABILITY,BUGFIX] Mag Bullet Attractor: Fixed attracted projectiles doing no damage

**2015-04-06, Hotfix 16.2.1**

- [FACTION,STATUS] Grineer Manic: Radiation and toxic procs less effective

**2015-04-09, Update 16.3**

- [MELEE,AOE] Slide attack knockdown: Knockdown radius of slide attacks reduced in PvE

**2015-04-13, Hotfix 16.3.3**

- [MOD,MELEE] Radiant Finish: Blinded enemies take increased finisher damage

**2015-04-23, Update 16.4**

- [MOD,ABILITY] Shield of Shadows / Vexing Retaliation: Damage to Nekros shared with Shadows; Vex Armor burst gives puncture or blast proc
- [MULTISHOT,SLAM,BUGFIX] Punch Through / slam attacks: Fixed Punch Through mods creating unlimited multishot through Volt Shield; slam attacks now drop to ground (no gliding slam)

**2015-04-28, Hotfix 16.4.4**

- [ABILITY,BUGFIX] Nova Antimatter Drop: Base explosion damage fixed to 100/125/150/200 scaling; fixed client 2x damage and minimal damage; Volt Shield improper multipliers fixed

**2015-05-06, Hotfix 16.4.5**

- **R** [HEADSHOT,CRIT,FORMULA,BUGFIX] Headshot / Infested Ancient crits: Headshots now consistent 2x multiplier regardless of head part; Infested Ancient vulnerable limb points consistently 3x
- [WEAPON,ABILITY,BUGFIX] Tonkor / Penta: Fixed Tonkor and Penta not affected by Volt Shield

**2015-05-12, Update 16.5**

- [HEADSHOT,AOE,BUGFIX] Headshot multiplier: Headshot multiplier no longer applied to radial damage (Conclave note); fixed projectile weapons not registering extra headshot damage

**2015-05-13, Hotfix 16.5.2**

- [ABILITY,BUGFIX] Mag Shield Polarize: Fixed Shield Polarize wiping overshields regardless of augment

**2015-05-19, Hotfix 16.5.6**

- [ABILITY,BUGFIX] Hydroid Tempest Barrage: Fixed damage not scaling with rank

**2015-05-27, Update 16.6**

- [MOD,ARMOR,ABILITY] Sonic Fracture / Volt Shield Dera: Banshee Sonic Fracture reduces enemy armor; fixed Dera keeping Volt Shield damage bonus

**2015-05-28, Hotfix 16.6.1**

- [ARMOR,ABILITY,BUGFIX] Nyx Mind Control: Fixed Mind Control removing armor from enemies

**2015-06-04, Update 16.7**

- [MOD,DOT,ABILITY] Contagion Cloud (Saryn): Melee kills leave gas cloud: 150 damage per second for 12s within 2 m

**2015-06-10, Update 16.8**

- [MOD,ABILITY,ARMOR] Hallowed Reckoning: Killed enemies leave Hallowed Ground 10s: 150 dmg/s to enemies, +250 armor to allies
- [FIRERATE,BUGFIX] Charge weapons / Lanka: Charge Rate stat added to Arsenal; fixed Lanka fire rate not updating with fire rate mods; fixed radial damage vs Lephantis

**2015-06-17, Update 16.9**

- [ABILITY,ARMOR,COMBO] Excalibur: Slash Dash targets all enemies in cone, counts toward combo; base armor 225 (250 Prime)

**2015-06-17, Hotfix 16.9.1**

- [MELEE,MOD,BUGFIX] Exalted Blade: Fixed Exalted Blade not inheriting melee mods; damage now scales with melee weapon mods

**2015-06-19, Hotfix 16.9.3**

- [MELEE,MOD,BUGFIX] Exalted Blade energy waves: Fixed energy waves not getting channeling buff or unique mod effects; client damage fixed (further fixes 16.9.4)

**2015-06-25, Update 16.10**

- [ABILITY,BUGFIX] Rhino Stomp / Grineer Dregs: Duration mods now affect Stomp suspension time; fixed Grineer Dregs taking no frontal melee damage

**2015-06-26, Hotfix 16.10.1**

- [MOD,BUGFIX] Primed Pistol Gambit: Arsenal stat fixed: base 17% crit chance, up to 187% at max rank

**2015-07-02, Hotfix 16.10.2**

- [WEAPON,RELOAD] Aksomati: Reload 2.8 -> 1.4

**2015-07-07, Update 16.11**

- [ABILITY,BUGFIX] Antimatter Drop: Fixed several weapons/projectiles not adding damage to Antimatter Drop

**2015-07-31, Update 17.0**

- [ABILITY,ARMOR,SHIELDS] Equinox and Frost rework: Equinox Day: bonus damage; Night: shields/armor; Rage: enemies vulnerable; Maim slash wave; Frost Freeze 100% cold proc AoE, Avalanche debuffs armor on frozen survivors
- **R** [FORMULA,MELEE] Parkour 2.0 parry: Parry now blocks only a base percent of damage; channeling while parrying blocks 100% and reflects damage for energy
- [MOD,MELEE,SLAM,AOE] New mods: Seismic Wave +50/100/150/200% slam radius; Combustion Beam kills explode 50-300 dmg; Concealed Explosives 50/60/70% thrown blade explode; Depleted Reload faster reload less magazine; parkour mods proc elemental on landing
- [WEAPON,FALLOFF,RELOAD] Shotguns: Damage increased across all shotguns, higher damage after falloff, some reload buffs
- [ARMOR,SHIELDS] Prime frame base stats: Rhino Prime armor 190 -> 275; Frost Prime shield 150 -> 175; Nyx Prime shield 100 -> 125, armor 15 -> 50; Ember Prime shield 100 -> 125; Wyrm Prime armor 150
- [WEAPON,RELOAD] Supra: Reload 3s, ammo 1080, base damage 35 -> 45
- **R** [AOE,BUGFIX] Explosions: Fixed explosions doing double damage to players and enemies; Ogris explosion range/impact adjusted
- [STATUS,MULTISHOT,BUGFIX] Automatic weapons status: Fixed incorrect proc chance increase for automatic weapons with multishot mods
- [ABILITY,BUGFIX] Hall of Mirrors / Juggernaut: Fixed clones doing full damage to Infested Juggernaut

**2015-07-31, Hotfix 17.0.2**

- [WEAPON,CRIT,STATUS] Lex Prime: Damage 85 -> 150, status 20% -> 25%, crit chance 20% -> 25%
- [RELOAD,BUGFIX] Strun: Fixed Strun not reloadable until all shells fired with reload mods

**2015-08-04, Hotfix 17.0.3**

- [MOD,RELOAD,BUGFIX] Depleted Reload / Vectis: Fixed Vectis reaching 0 clip from Depleted Reload

**2015-08-07, Hotfix 17.0.5**

- [WEAPON,ELEMENTS,AOE] Grattler: Explosions now deal damage; damage type Magnetic -> mostly Puncture
- [ABILITY,HEALTH,FORMULA] Frost frozen enemies: Impact damage on mid-air frozen enemies now % health damage instead of instant kill; Shattering Impact fix for impact weapons

**2015-08-12, Update 17.1**

- [WEAPON] Grattler: Ammo capacity and explosion radius adjusted (no numbers given)
- [FIRERATE,BUGFIX] Bows: Fixed bows reaching negative draw rate with fire rate mods

**2015-08-14, Hotfix 17.1.5**

- [MOD,MELEE] Covert Lethality: Now gives lethal damage on finishers instead of on undetected enemies

**2015-08-19, Update 17.2**

- [ABILITY,STATUS,BUGFIX] Blast procs / Elytron Thumper: Fixed Blast procs not functioning; Elytron Thumper combines, refreshes duration and stacks damage up to 4x
- [COMPANION,SCALING] Specters: Specter damage now scales with rarity; fixed scaling when summoned late in missions
- [STATUS,HEALTH,BUGFIX] Viral proc: Fixed Viral procs leaving permanently incorrect health values
- [AOE,BUGFIX] Radial damage abilities: Fixed abilities with radial damage not properly hitting enemies

**2015-08-20, Hotfix 17.2.1**

- [MOD,ARMOR,BUGFIX] Shattering Impact / Adhesive Blast: Fixed Shattering Impact giving armor to enemies with none; fixed Adhesive Blast making Ogris pass through targets

**2015-08-26, Update 17.2.4**

- [WEAPON,BUGFIX] Redeemer: Fixed first hit not dealing damage to enemies unless the player was inside them

**2015-08-27, Hotfix 17.2.5**

- [AOE,MELEE,WEAPON,BUGFIX] Jat Kittag: Fixed PvP-only ground-attack radius reduction unintentionally also applying to the PvE weapon (reverts the 17.2.4 radius change for PvE)

**2015-09-02, Update 17.3**

- [HEADSHOT,AOE,BUGFIX] Headshot counting: AoE damage no longer counts toward earning a headshot

**2015-09-04, Hotfix 17.3.1**

- [ARMOR] Arid and Frontier Butcher: Armor reduced from 300 to 5

**2015-09-09, Update 17.4**

- [WEAPON,MOD,BUGFIX] Vulklok: Fixed Vulklok not receiving magazine size, fire rate and reload time changes from mods

**2015-09-11, Hotfix 17.4.2**

- [WEAPON,CRIT,STATUS,FIRERATE] Vulklok: Damage reduced, accuracy and rate of fire reduced, electric proc chance increased, crit chance and crit damage increased (no numbers given)

**2015-09-16, Hotfix 17.4.3**

- [WEAPON,FIRERATE] Vulklok: Time between shots changed from 0.5s to 0.15s
- **R** [FIRERATE,MOD] Fire rate mods on burst weapons: Fire rate mods now reduce the time between shots within a burst on burst-fire weapons

**2015-09-23, Update 17.4.5**

- [WEAPON,MULTISHOT,FIRERATE,BUGFIX] Simulor: Fixed too many explosions when used with Mirage Hall of Mirrors and fire rate mods

**2015-10-01, Update 17.5**

- [ABILITY,MOD] Chroma Elemental Ward: Electric discharge now scales with range mods instead of strength; poison holster/reload speed now scales with duration mods instead of strength
- [ABILITY] Mesa Peacemaker: Each enemy slain shrinks the ring and increases Mesa's damage dealt; auto-attacks all enemies in the ring
- [ABILITY,MELEE,MOD] Valkyr Hysteria and Ripline: Hysteria now benefits from melee weapon mods; Ripline damage increases per cast (no numbers given)
- [ABILITY,STATUS] Nyx Psychic Bolts: Psychic Bolts now have a chance to Radiation proc enemies
- [ABILITY,MULTISHOT] Mirage Hall of Mirrors: Only two clones fire projectiles; their damage increased to compensate (no numbers given)
- [ABILITY,BUGFIX] Bullet Jump and radial damage fixes: Fixed Bullet Jump retaining elemental damage of removed mods; fixed Void Vor, Jackal legs and Lephantis stage 2 not taking radial damage
- [MELEE,BUGFIX] Melee attack speed mods: Fixed melee attack speed mods affecting unrelated animations

**2015-10-02, Hotfix 17.5.3**

- [HEALTH,ARMOR,ABILITY] Atlas: Base armor increased to 450

**2015-10-02, Hotfix 17.5.4**

- [WEAPON,MULTISHOT,BUGFIX] Stug: Fixed uncharged Stug shots doing the same damage as fully charged shots when multishot mods were equipped

**2015-10-05, Hotfix 17.5.5**

- [SCALING] Archwing Defense: Enemy level scaling reduced in Archwing Defense missions (no numbers given)

**2015-10-08, Hotfix 17.6.2**

- [ABILITY,ARMOR,HEALTH,CRIT,STATUS] Atlas Landslide and Rumblers: Landslide scales with melee mods, proc chance and crit multiplier increased; Rumbler health affected by health/shield mods, armor by armor/strength mods, base armor raised to 500; Tectonics health uses Atlas armor

**2015-10-21, Update 17.8**

- [WEAPON,MULTISHOT,AOE,BEAM] Ignis: Innate multishot increased, 2m punch-through added, magazine and ammo capacity increased (no numbers given)
- [MOD,BUGFIX] Primed Ravage: Fixed damage distribution differing between Host and Client (total damage was correct)

**2015-10-22, Hotfix 17.8.1**

- [ABILITY,ELEMENTS,BUGFIX] Chroma elemental damage: Fixed Chroma elemental damage always being Heat regardless of colour

**2015-10-28, Update 17.9**

- [WEAPON,ELEMENTS] Cerata: Quick attacks deal Toxin damage; thrown attacks have added Puncture damage
- [MOD,RELOAD] Eject Magazine / Tactical Reload / Lock and Load: Former Conclave mods now usable in PvE: weapons reload while holstered
- [MOD,WEAPON] Spring-Loaded Broadhead (Daikyu): Former Conclave mod now usable in PvE: increased damage after projectile travels 20m

**2015-11-04, Update 17.10**

- [ABILITY,STATUS,DOT,ELEMENTS,HEALTH,ARMOR] Saryn rework: Spores: guaranteed Viral proc on explosion, copies host Toxin proc, 1s ticks. Miasma: +100% damage vs Viral-proc target and +100% vs Toxin-proc target. Toxic Lash: guaranteed Toxin proc, scales off modded melee damage. Passive +25% status duration, armor 175, health 125
- [ABILITY,MOD,BUGFIX] Adhesive Blast: Description changed to state 100% sticky chance at max rank (text only)

**2015-11-05, Hotfix 17.10.1**

- [ABILITY,STATUS] Saryn Toxic Lash and Spores: Toxic Lash can now proc multiple times; Spores detonate at reduced spread when target dies

**2015-11-10, Hotfix 17.10.4**

- [MOD] Crowd Dispersion: Range and damage adjusted to scale better per rank (no numbers given)
- [ABILITY,BUGFIX] Saryn Molt: Fixed Molt exploding twice when killed; explosion damage doubled to compensate
- [ABILITY,ARMOR,BUGFIX] Chroma Vex Armor: Fixed Vex Armor reducing player armor rating

**2015-11-12, Update 17.11**

- [ABILITY,BUGFIX] Chroma Vex Armor: Fixed bonus using 4.5x multiplier instead of intended 3.5x
- [ABILITY,DOT,BUGFIX] Chroma Afterburn: Fixed Afterburn augment leaving lingering damage if killed while active

**2015-12-03, Update 18.0**

- **R** [WEAPON,COMBO,FORMULA] Sniper Rifle combo counter: New: successive sniper kills build a combo counter giving a damage bonus per kill; resets after a delay or on a missed shot (no numbers given)
- [ABILITY,HEADSHOT] Ivara Prowl: Prowl grants increased headshot damage (no numbers given)
- [SCALING] Survival/Excavation scaling: Many Survival and Excavation missions rebalanced so enemy level scaling is consistent (no numbers given)
- [ABILITY,ARMOR,MELEE] Rhino Charge and Iron Skin: Charge deals double damage to targets affected by Stomp; distance uses combo counter; Iron Skin has absorb period and is affected by armor
- [COMPANION,STATUS,DOT,ARMOR] Djinn Fatal Attraction: Acid spray now applies a guaranteed Corrosive proc and does DoT, stripping armor
- [MELEE,ELEMENTS,BUGFIX] Melee dismemberment and Castanas: Fixed Castanas not working with elemental and multishot mods; fixed enemies not sliced by appropriate damage types
- [ABILITY,DOT,STATUS,BUGFIX] Saryn Miasma: Fixed Miasma DoT procs not triggering when cast right after previous Miasma DoTs ended
- [WEAPON,MULTISHOT,BUGFIX] Multishot ammo consumption: Fixed multishot ammo consumption allowing firing weapons with clip size 0; fixed Velocitus hitting Fomorian Core multiple times per shot
- [WEAPON,DOT,STATUS,BUGFIX] Acrid: Fixed Acrid Toxin DoT not applying to Osprey

**2015-12-04, Hotfix 18.0.2**

- [ABILITY,STATUS] Ivara Slumber Arrow: Targets wake early if health drops below 50% (like Equinox Rest)

**2015-12-08, Hotfix 18.0.5**

- [CRIT,MOD,BUGFIX] Naramon Shadow Step: Fixed trigger firing on any critical hit instead of only melee crits

**2015-12-09, Hotfix 18.0.6**

- [STATUS,BUGFIX] Impact proc: Fixed Impact procs forcing a stagger animation regardless of enemy action

**2015-12-16, Update 18.1**

- **R** [FACTION,FORMULA] Sentient adaptation: Sentients and Shadow Stalker now gain immunity to physical damage types separately (Puncture, Slash, Impact) instead of together
- [ABILITY,COMBO,MELEE] Wukong Iron Jab / Rhino Iron Skin: Iron Jab increases melee combo counter on hit; self-damage no longer increases Iron Skin damage buffer
- [WEAPON,AOE,BUGFIX] Drakgoon: Fixed innate punch-through not functioning

**2016-01-05, Update 18.2**

- [ELEMENTS,SCALING,FACTION] Sortie modifiers: Enemy Elemental/Physical Damage and Resistance Sortie modifiers combined: enemies get both increased damage and resistance of that type

**2016-01-13, Update 18.3**

- [SCALING] Sortie Defense scaling: Sortie Defense (and fixed-duration Defense) difficulty now starts rising at wave 5, compressing 15 waves of scaling into 10

**2016-01-14, Hotfix 18.3.1**

- [MELEE,WEAPON,BUGFIX] Excalibur passive: Fixed Excalibur's sword passive not applying to Rapier weapons
- [EXIMUS,BUGFIX] Eximus damage resistance: Fixed Eximus units having unusual damage resistance (invulnerable bug)

**2016-01-22, Update 18.4**

- [ABILITY,ARMOR,BUGFIX] Mind Control and base armor: Fixed Mind Controlled enemies taking less damage at end of duration; fixed Clients ending with 50 base armor after The Second Dream

**2016-01-25, Hotfix 18.4.1**

- [ABILITY,BUGFIX] Chroma Vex Armor: Fixed Vex Armor not functioning against high-level Infested Nanite clouds

**2016-01-29, Hotfix 18.4.5**

- [WEAPON,RELOAD] Strun Wraith: Magazine 8 -> 10; Slash 50 -> 60, Puncture 37.5 -> 45, Impact 162.6 -> 195; full reload time slightly longer

**2016-02-04, Hotfix 18.4.7**

- [WEAPON,COMBO,BUGFIX] Sniper combo on Lanka: Fixed Sniper rifle combo multiplier not working on Lanka; fixed Mind Control damage dropoff again
- [ABILITY,MOD] Equinox augments: New Duality (clone deals percent of weapon damage), Calm and Frenzy, Peaceful Provocation augments

**2016-02-05, Hotfix 18.4.8**

- [ABILITY,BUGFIX] Duality augment: Fixed Duality augment scaling improperly

**2016-02-11, Hotfix 18.4.10**

- [MOD,WEAPON,BUGFIX] Ivara Artemis Bow / Lanka: Fixed Artemis Bow not receiving rifle mod buffs; fixed Lanka combo meter not updating on kill

**2016-02-22, Hotfix 18.4.13**

- [WEAPON,CRIT,STATUS,MELEE] Spira Prime and Crimson Dervish: Spira Prime crit chance to 30%, crit multiplier to 2.5x; Crimson Dervish Coiling Impale final attack now delivers a Stun proc
- [MOD,COMBO,BUGFIX] Weeping Wounds: Fixed mod not increasing with melee combo multiplier

**2016-03-04, Update 18.5**

- **R** [FORMULA,ARMOR] Health Conversion: New general feature: picking up Health Orbs grants up to 450 armor, stacking up to 3 times, a stack consumed 2s after damage
- [ABILITY,MOD] Energy Conversion: Picking up an Energy Orb grants +60% Ability Strength to the next ability cast
- [ABILITY,ARMOR] Nekros Terrify: No longer fears boss-type enemies but still applies armor reduction debuff
- [ABILITY] Landslide, Charge, Ripline energy: Landslide and Charge 0.8x energy multiplier per successive hit; Ripline 0.5x per successive hit
- [WEAPON,CRIT] Hate, Reaper Prime, Ether Reaper: Damage and critical stats widely improved (no numbers given)
- [STATUS,EXIMUS,FACTION] Grineer Flameblade: Given two flame axes with a high chance to proc burning
- [WEAPON,HEADSHOT,BUGFIX] Sniper scope: Fixed sniper rifle scope damage modifiers being applied twice
- [COMBO,MELEE,BUGFIX] Wukong passive / Body Count: Fixed Body Count adding excessive combo time due to Wukong passive
- [EXIMUS,STATUS,BUGFIX] Shock Eximus and Leech Eximus: Fixed Shock Eximus auras having no effect; fixed toggled abilities blocking Leech Eximus energy drain
- [MOD,AOE,BUGFIX] Adhesive Blast on Penta: Fixed Adhesive Blast causing Penta to detonate after a time

**2016-03-05, Hotfix 18.5.2**

- [COMPANION] Kavat: Melee damage output halved

**2016-03-07, Hotfix 18.5.4**

- [ABILITY,MOD,DOT] Provoked / Inaros bleed: Provoked mod now affects Inaros' bleed out damage

**2016-03-10, Hotfix 18.5.6**

- [FACTION,STATUS,EXIMUS] Shock Eximus aura: Aura now procs Electric instead of Magnetic (all 4 raw elements now represented)

**2016-03-23, Hotfix 18.6.3**

- [FACTION,HEALTH,ARMOR] Bursa: Weapon damage, health, armor and front-facing damage reduction reduced (no numbers given)
- [WEAPON,MULTISHOT,BUGFIX] Simulor: Fixed Simulor not applying multishot upgrades for Clients

**2016-03-30, Update 18.7**

- [FACTION,STATUS,SCALING] Sapping Osprey and Juggernaut: Sapping Osprey base damage reduced and proc chance removed; Juggernaut level capped at 80

**2016-04-06, Update 18.8**

- [WEAPON,STATUS] Sibear: New weapon: charge attacks give 50% status bonus
- [STATUS,MELEE,BUGFIX] Toxic Lash and Traumatic Redirection: Fixed their status effects not applying to finishers
- [WEAPON,FIRERATE,BUGFIX] Dual Toxocyst: Fixed getting excited from elemental status effects

**2016-04-08, Hotfix 18.8.1**

- [FACTION,STATUS,ELEMENTS] Hyekka Master: Ignis damage cut by almost half and status chance reduced by 10%; Firebomb damage -5% and status chance -20%

**2016-04-13, Hotfix 18.8.2**

- [MELEE,BUGFIX] Kaszas: Fixed Kaszas not having its unique combo attacks

**2016-04-20, Update 18.9**

- [MOD,DOT,BUGFIX] Lifestrike with lifesteal on procs: Fixed free lifesteal from channeling after a proc; lifesteal on procs now continues until DoT ends
- [WEAPON,MOD,BUGFIX] Panthera: Fixed Panthera alt fire consuming more ammo with punch-through mod

**2016-04-30, Hotfix 18.10.2**

- [FACTION,STATUS] Executioners and Rathuum: Reth Drakgoon -75%, Reth Roller -50%; Nok Sobek damage halved with +10% status chance, Deth Carabus 15% -> 1% max health per tick; Hinds halved with falloff 20-30m; Rathuum enemy health/armor -50-75% with more shields

**2016-05-02, Hotfix 18.10.4**

- [MOD,BUGFIX] Electromagnetic Shielding: Fixed damage transfer not scaling with fusion level and taking 100% of transfer damage

**2016-05-11, Update 18.11**

- [ABILITY,MOD] Warframe augments: Ash Fatal Teleport finisher +200% damage; Banshee Resonating Quake +100 damage per second active; Chroma Everlasting Ward retains effect
- [WEAPON,FIRERATE,BUGFIX] Panthera: Fixed alt fire consuming less ammo with fire rate mods
- [COMBO,MELEE,BUGFIX] Melee combo timer: Fixed combo timer not counting down during transforming ultimate abilities (Hysteria, Exalted Blade)

**2016-05-17, Update 18.12**

- [ABILITY,ARMOR] Vauban Shred: New Bounce landmine strips armour
- [ABILITY,MOD,BUGFIX] Vauban Vortex: Fixed ability strength mods barely applying to Vortex blast and DoT

**2016-05-27, Update 18.13**

- [ABILITY,DOT,ARMOR,SHIELDS] Mag rework: Pull and Crush deal bonus damage to magnetized enemies; Magnetize DoT scaled by absorbed damage, up to 4 targets; Polarize fixed shield damage and permanent armour debuff on armoured targets
- [ABILITY,ELEMENTS,AOE] Volt rework: Electric Shield charged with Shock deals Electric damage; Discharge turns enemies into Tesla Coils; Shock on coil causes AoE burst; Capacitance Discharge shield bonus 1.5/2/2.5/3%
- [ABILITY] Mirage Sleight of Hand and Prism: Sleight of Hand damage and range increased; Prism blind now needs line of sight, damage buffed slightly
- [ABILITY] Valkyr Hysteria: Incoming damage mitigated is absorbed and released at End Hysteria; longer duration = less mitigation
- [ABILITY] Excalibur Exalted Blade: Damage now diminishes with distance traveled and enemies punctured
- [ABILITY] Trinity Blessing: Damage resistance formula 100 - Square(Average(Tenno Health %))
- [ABILITY,STATUS,DOT,MOD] Warframe passives: Ash: Bleed procs 25% deadlier and 50% longer; Ember: Heat status gives +35% Ability Strength; Limbo +50% holster/reload speed in Rift; Volt: travel distance adds Electrical damage; Vauban +25% armour from nearby frames
- [ABILITY,BUGFIX] Executioner Nok Carabus: Fixed Carabus dealing more damage than intended

**2016-05-27, Hotfix 18.13.1**

- [ABILITY,MULTISHOT,MOD] Mesa Peacemaker: Multishot secondary mods now inherited by Peacemaker (only non-weapon-specific secondary mods); Regulators base damage reduced to compensate

**2016-06-01, Hotfix 18.13.2**

- [ABILITY,BUGFIX] Trinity Blessing: Damage resistance now a flat value capped at 75% instead of averaged; fixed possible infinite damage multiplier
- [ABILITY] Valkyr Hysteria: Each kill reduces Hysteria aura by 1 meter
- [COMBO,WEAPON,BUGFIX] Lanka combo: Lanka projectiles only increase the sniper combo counter once per enemy hit in Magnetize
- [ABILITY,BUGFIX] Mag Magnetize: Fixed Mag self-damage from Magnetize

**2016-06-08, Update 18.14**

- [WEAPON,CRIT,ELEMENTS] Dark Split-Sword: New weapon with different damage, status and critical chance per form
- [ABILITY,CRIT,MOD,MELEE] Wukong augments: Primal Rage: +10% crit chance per kill up to 100%, decays 1%/s; Iron Vault: slam after Iron Jab +500% extra damage
- [EXIMUS,STATUS,ARMOR] Kela De Thaym: Can now take damage procs (Corrosive lowers armor, Heat burns) except stagger/knockdown
- [COMPANION,MOD,BUGFIX] Helios Detect Vulnerability: Max rank bonus fixed to 2.75x damage instead of 2.5x

**2016-06-15, Update: Lunaro**

- [CRIT,MELEE,MOD,BUGFIX] Maiming Strike: Fixed Maiming Strike not applying critical damage if slide was cancelled right before the attack
- [SCALING] Arena Executioners: Level 85 Arena Executioners have +50-100% health and +50% armor

**2016-06-28, Hotfix: Lunaro 6**

- [ARMOR,STATUS,BUGFIX] Vay Hek: Fixed Vay Hek armor not being affected by Corrosive procs

**2016-07-08, Update: Specters of the Rail 0.0**

- [MOD,STATUS] Archwing dual stat mods: Arch-Melee +60% physical type and +60% status chance; Arch-Gun +90% physical type and +90% status chance (Meteor Crash, Nebula Bore, Astral Slash, Comet Blast, Quasar Drill, Zodiac Shred)
- [COMPANION,CRIT,ARMOR] Kavat abilities and mods: Cat's Eye grants nearby Tenno crit chance; Sharpened Claws sunders armour (no numbers given)
- [MOD,ELEMENTS] Archwing augments: Afterburner: exhaust flames deal 500 Heat; Cold Snap: freezes enemies near black hole
- [WEAPON,CRIT,STATUS,ELEMENTS,MELEE] Dark Split-Sword and Twin Basolk: Dark Split-Sword dual wield crit 25%, mult 2.5x, heavy blade element 90, status 25%; Twin Basolk status 40%, element 65, ground slam damage x4, radius 7.5m, status 65%
- [WEAPON,ELEMENTS,STATUS] Stradavar: Auto fire more Impact less Puncture/Slash, semi-auto more Puncture less Slash; auto damage slightly down, semi up; status chance 15%
- [MELEE,FORMULA] Multistrike finishers: Damage now split across each hit instead of delivered at the end
- [MOD,FIRERATE] Mesa Peacemaker: Pistol fire rate mods now affect Peacemaker
- **R** [FACTION,MOD,BUGFIX] Faction damage mods: Fixed 'Damaged' faction-specific damage mods all affecting Corpus even if for other factions
- [STATUS,SHIELDS,BUGFIX] Magnetic status: Fixed Magnetic status lowering victim shields further upon expiry when re-triggered
- [ABILITY,ELEMENTS,BUGFIX] Volt Static Discharge passive: Fixed passive not adding Electricity damage to Electric Shields
- [ABILITY,BEAM,BUGFIX] Magnetize beam absorption: Fixed Magnetize absorbing more damage than intended from beam weapons
- [MOD,BUGFIX] Rage mod: Fixed Rage triggering even when all damage was blocked by channeled blocking
- [WEAPON,ELEMENTS,BUGFIX] Redeemer: Fixed volatile runners not exploding when killed by a Redeemer shotgun blast

**2016-07-12, Hotfix: Specters of the Rail 0.5**

- [MOD,STATUS,BUGFIX] Archwing gun mods: Fixed new Archwing gun mods only increasing Impact status

**2016-07-14, Hotfix: Specters of the Rail 0.7**

- [SCALING] Pluto enemy levels: Enemy levels on Pluto rebalanced to follow node order

**2016-07-26, Hotfix: Specters of the Rail 0.13**

- [COMPANION,CRIT] Kubrow damage: Removed link between crit chance and Kubrow base damage; base damage +150% and base crit multiplier 1.6x -> 3x
- [EXIMUS,AOE] Arctic Eximus Snow Globe: Globe blocks radial damage but no longer blocks damage from sources inside it

**2016-07-28, Update: Specters of the Rail 1**

- [EXIMUS,BUGFIX] Arctic Eximus: Fixed enemy inside the bubble not taking gun or melee damage until the outer bubble was popped

**2016-08-03, Update: Specters of the Rail 2**

- [HEALTH,EXIMUS] Kela De Thaym: Increased resistance to health drain abilities

**2016-08-10, Hotfix: Specters of the Rail 2.1**

- [ABILITY,MOD] Nekros Shadows of the Dead: Shadows reduced to 7 and no longer affected by mods; stronger Shadows, health decay now scales with Duration
- [MOD,BUGFIX] Archwing physical damage mods: Fixed Archwing Impact, Slash, Puncture mods giving flat bonuses instead of percentages (+90%)

**2016-08-10, Hotfix: Specters of the Rail 2.2**

- [WEAPON,CRIT,BUGFIX] Paris Prime: Fixed Arsenal stats including crit chance shown as 25% vs expected 45%

**2016-08-16, Update 21.5**

- [ABILITY,DOT,ELEMENTS] Hydroid Undertow: Allies shooting into Undertow transfer half their damage to all enemies in puddle; DPS now % of target max health, scales with enemy count; deals Impact damage

**2016-08-19, Update: The Silver Grove**

- [ABILITY,MOD,BUGFIX] Mesa Ballistic Battery: Fixed rank 0 absorbing up to 200 damage per shot instead of intended 20
- [RELOAD,BUGFIX] Reload time: Fixed reload time accumulating when canceling reload with 0 ammo in clip

**2016-08-22, Hotfix: The Silver Grove 2**

- [ABILITY,STATUS,BUGFIX] Titania Razorwing: Fixed Razorwing weapons having zero proc chance

**2016-08-23, Hotfix: The Silver Grove 3**

- [MOD] Shotgun Amp Aura: Buffed to 18% at max rank

**2016-08-25, Hotfix: The Silver Grove 4**

- [WEAPON] Tetra: Damage increased (no numbers given)

**2016-08-31, Update: The Silver Grove 1.0**

- [ABILITY,MOD,ELEMENTS,STATUS] Ember Flash Accelerant and Inaros Elemental Sandstorm: Flash Accelerant +50% casting speed and +50% Fire damage to allies; Elemental Sandstorm 50% status chance based on melee weapon damage types

**2016-09-15, Update: The Silver Grove 2.0**

- [MOD,BUGFIX] Pistol Amp Aura: Fixed Pistol Amp Aura not increasing pistol damage

**2016-10-05, Update: The Vacuum Within**

- [WEAPON,ELEMENTS,COMPANION] Gazal Machete: Kills add bonus Corrosive damage to Djinn's next Fatal Attraction; Fatal Attraction gives the weapon a period of Corrosive damage

**2016-10-06, Hotfix: The Vacuum Within 2**

- [WEAPON,BUGFIX] Halikar: Fixed throw damage being 10 instead of intended 105

**2016-10-20, Update: The Index Preview**

- [HEADSHOT,FACTION,BUGFIX] Corpus Scrambus/Comba: Fixed not being able to headshot Corpus Scrambus and Comba

**2016-10-21, Hotfix: The Index Preview 3**

- [MOD,BUGFIX] Shield Charger Aura: Fixed giving +120% shield and regen instead of +60%/+60%

**2016-10-25, Hotfix: The Index Preview 4**

- [WEAPON,ELEMENTS,STATUS,BUGFIX] Caustacyst: Removed unintended Slash status chance from projectile; now purely Corrosive, charged attack keeps 3x damage multiplier

**2016-10-27, Update: Recurring Nightmares**

- [MOD,ELEMENTS,RELOAD] Nightmare mods: Chilling Reload (Shotgun) increases Cold damage and reload speed; Drifting Contact (Melee) increases combo duration and status chance (no numbers given)

**2016-11-11, Update 19.0**

- [WEAPON,CRIT,STATUS,MELEE] Silva and Aegis: Blocking increases crit and status chance by 15% (max 60%) to next attack
- [WEAPON,ELEMENTS,MELEE] Ack and Brunt: Blocking now absorbs elemental damage and adds that element to base attacks
- [MOD,ELEMENTS] Static Discharge: Damage reduced because Prova deals at least 5 ticks per charge attack
- [FACTION,STATUS,ARMOR] Tyl Regor: Now vulnerable to Corrosive procs
- [WEAPON,AOE,BUGFIX] Boltor punch-through: Fixed projectile weapons with Punch Through not going through allies; fixed Boltor projectiles absorbing melee damage
- [STATUS,BUGFIX] Invulnerability abilities: Fixed some enemies applying status effects through Iron Skin and Warding Halo

**2016-11-14, Hotfix 19.0.3**

- [WEAPON,CRIT,STATUS,RELOAD,AOE] Zarr: Crit 10% -> 15%, status 15% -> 20%; Barrage reload matches Cannon; punch-through added to Barrage; self-damage removed from cluster bombs

**2016-11-15, Hotfix 19.0.4**

- [MOD,WEAPON,BUGFIX] Zarr Adhesive Blast: Fixed Adhesive Blast not working on Zarr

**2016-11-18, Hotfix 19.0.5**

- [MOD,DOT,BUGFIX] Riven negative damage / Magnetize: Fixed negative-damage Rivens underflowing Magnetize DoT into billions of damage

**2016-11-18, Hotfix 19.0.6**

- **R** [MOD,FORMULA] Riven Disposition: Riven Disposition (Faint, Neutral, Strong) added; more powerful Rivens for less used weapons; existing Rivens rebalanced

**2016-11-25, Update 19.1**

- [ABILITY] Ash Blade Storm: Each mark costs 15 energy, refunded if squadmate kills the marked enemy

**2016-12-01, Update 19.2**

- [MOD,MELEE,STATUS] Condition Overload: New melee mod: +60% melee damage for each status type affecting the target
- [MOD,MELEE,STATUS,COMBO] New melee mods: Relentless Combination +100% combo chance when Slash status deals damage; Enduring Affliction +150% status duration on hit
- [MOD,STATUS] Warframe augments: Hydroid Corroding Barrage: each projectile 100% Corrosive status; Frost Icy Avalanche absorbs 60 damage per enemy hit

**2016-12-16, Update 19.4**

- [MOD,BUGFIX] Operator buffs: Fixed conditional mod buffs being activated by Operator power

**2016-12-20, Update 19.4.2**

- [WEAPON,CRIT,STATUS] Glaive Prime: Base damage 35 -> 45, status chance 10% -> 20%, added forced knockdown and bleed status
- [WEAPON,CRIT] Sicarus Prime: Base damage 30 -> 40, crit chance 10% -> 20%, crit multiplier 1.5 -> 2
- [MULTISHOT,BUGFIX] Projectile weapons: Fixed low Accuracy plus Multishot mods causing projectiles to fly in unintended directions
- [HEADSHOT,BUGFIX] Kuva Fortress turrets: Fixed body shots counting as headshots

**2016-12-22, Update 19.5**

- [WEAPON,MOD] Riven Mods for shotguns and secondaries: Riven Mods now available for shotguns and secondary weapons; secondary base damage rebalanced to compensate (no numbers given)

**2017-01-03, Hotfix 19.5.4**

- **R** [MOD,STATUS,BUGFIX] Negative Riven stats: Fixed negative status duration giving infinite status, negative ammo capacity giving infinite ammo, negative damage Rivens healing enemies (and negative crit multiplier)

**2017-01-03, Hotfix 19.5.5**

- [MOD,RELOAD,FIRERATE,MULTISHOT,BUGFIX] Extreme negative Rivens: Fixed -100% status duration cancelling Corrosive, -100% reload making instant reload, worse than -100% fire rate problems, multishot below -100% crash

**2017-01-27, Hotfix 19.8.1**

- [MOD] Aklex Riven Disposition: Disposition changed from Strong to Neutral

**2017-02-09, Update 19.10**

- [MOD,DOT,BUGFIX] Adhesive Blast: Fixed unintentional DoT from Adhesive Blast on Ogris, Penta, Secura Penta, Tonkor

**2017-02-14, Hotfix 19.10.1**

- [WEAPON,MOD] Taxon Molecular Conversion: Damage conversion per rank changed from 50/100/150/200/200/200 to 50/75/100/125/150/200
- [MOD,FIRERATE,BUGFIX] Secondary Riven fire rate: Fixed negative secondary Riven fire rate affecting primary bow fire rate

**2017-02-16, Hotfix 19.11.1**

- [COMPANION,FIRERATE,BUGFIX] Smeeta Charm: Fixed Smeeta's Charm buff giving bows an unintended huge fire rate

**2017-02-22, Hotfix 19.11.4**

- [ABILITY] Rhino Roar: HUD now shows added damage buff amount (display only)

**2017-02-28, Hotfix 19.11.5**

- [WEAPON,AOE] Javlok: Projectile collision size increased; deals 50 Heat AoE damage in 1.6m radius
- [AOE,EXIMUS,BUGFIX] Eximus shields and Snow Globe: Fixed explosions and radial damage not working inside Eximus shields; Snow Globe now blocks only appropriate explosion damage
- **R** [MOD,BUGFIX] Warframe Auras: Fixed Warframe Auras not stacking in missions
- [HEADSHOT,BUGFIX] Ragdoll hit location: Fixed enemies in unconscious ragdoll state not taking damage to the correct body part

**2017-03-02, Update 19.12**

- [WEAPON,BUGFIX] Euphona Prime: Fixed Euphona Prime doing no damage to ragdolled enemies

**2017-03-06, Hotfix 19.12.2**

- [ABILITY,BUGFIX] Vauban Bastille and Vortex: Fixed them lingering in tiles after players left, continuing to damage enemies

**2017-03-10, Hotfix 19.13.1**

- [WEAPON,AOE,BUGFIX] Javlok: Fixed Javlok not dealing AoE damage on throw

**2017-03-24, Update 20.0**

- [ABILITY,MELEE,MOD] Octavia: New: Mallet deals damage; Metronome buffs including Forte melee damage and Opera multishot; Amp doubles damage and range of Mallets
- [WEAPON,CRIT] Miter: Crit chance 5% quick shot and 10% charged shot; dismemberment chance increased
- [WEAPON,CRIT] Harpak: Alt-fire charge removed (instant harpoon); crit chance 20%
- [WEAPON,CRIT,STATUS] Hind: Added single-shot semi-auto alt fire with higher damage, crit and status chance (no numbers given)
- [WEAPON,CRIT,STATUS,FIRERATE] Panthera: Primary automatic with higher fire rate, status 20%, crit 10%, crit multiplier 2x, ammo cost 2; secondary status 35% and crit 25%
- [WEAPON,CRIT,STATUS] Paracyst: Primary damage +5; status chance 30% both modes; primary crit chance 10%
- [WEAPON,CRIT,ELEMENTS] Buzlok: Damage 45 -> 60; physical split 50% Impact/40% Puncture/10% Slash; crit chance 15%, crit multiplier 2.5x; +50% crit chance on Beacon targets
- [WEAPON,ELEMENTS,BEAM] Glaxion: Cold damage 250 -> 333; ammo consumption rate reduced
- [WEAPON,AOE,STATUS] Ogris: Status chance 35%; charge time reduced; direct Impact 100; AoE damage 600; AoE radius 6m
- [WEAPON,CRIT,FIRERATE] Attica: Fire rate increased; crit chance 25%; crit multiplier 2x; ammo capacity 20
- [WEAPON,CRIT,AOE] Tonkor: Now deals self-damage like other launchers; crit chance reduced to 25%
- [WEAPON,STATUS,CRIT,AOE] Simulor: Status 30%, crit 2% added; full stack 5 -> 3 orbs; explosion 50 -> 75 per orb (225 full) with range 1-6m; stack-event damage 150-250 -> 20-40; max ammo 60
- [WEAPON,STATUS,CRIT,AOE] Synoid Simulor: Status 35%, crit 5% added; full stack 5 -> 4 orbs; explosion 75 per orb (300 full) range 1-8m; stack-event damage 150-250 -> 20-50; max ammo 75
- [WEAPON,MELEE,SLAM,AOE] Telos Boltace: Slide attack after vortex now causes radial blast and ragdolls enemies
- [ABILITY,MOD,ELEMENTS] Limbo Cataclysm and Rift Torrent: Cataclysm collapse damage scales with health and shields of enemies in Rift; Rift Torrent grants 15/20/25/30% damage per enemy affected by Rift Surge
- **R** [DOT,STATUS,FORMULA,BUGFIX] DoT stealth multiplier: Fixed DoT procs double-dipping on stealth multipliers, exceeding intended 8x
- [MOD,WEAPON,BUGFIX] Kohm magazine: Fixed Kohm magazine dropping from 960 to 120 when Twin Rogga equipped first
- [MOD,AOE,BUGFIX] Penta Tether Grenade: Fixed Tether Grenade mod cancelling self damage
- [ARMOR,FACTION,BUGFIX] Drekkar Scorpion: Armor reduced to match other Scorpion variants
- [ARMOR,ABILITY,BUGFIX] Corrosive Projection Aura: Fixed Hyena Pack being immune to the aura
- [ABILITY] Rhino Roar: Roar now only buffs non-Tenno allies that have a weapon

**2017-03-24, Hotfix 20.0.1**

- [WEAPON,CRIT,BUGFIX] Dread: Fixed Arsenal UI displaying reduced crit chance/multiplier on projectile weapons (UI only, values restored)

**2017-03-24, Hotfix 20.0.2**

- [WEAPON,BUGFIX] Mutalist Quanta: Fixed projectiles not scaling when stacked

**2017-03-27, Hotfix 20.0.4**

- [WEAPON,STATUS,ELEMENTS] Telos Boltace and Dread: Slide interval 6s -> 8s; +100 Impact on Stormpath; Dread charged shot status returned to 20%
- [ABILITY,MELEE,BUGFIX] Octavia Amp: Fixed Amp not buffing melee damage
- [MOD,FORMULA,BUGFIX] Negative total damage Rivens: Fixed Rivens giving negative total damage rolling over into huge damage

**2017-03-28, Hotfix 20.0.5**

- [FACTION,CRIT] Nullifier Projector Drone: Nullifier shield drones can now take critical damage

**2017-03-29, Hotfix 20.0.6**

- [WEAPON,CRIT,BUGFIX] Miter: Fixed Arsenal crit chance display of charged projectiles

**2017-03-30, Hotfix 20.0.8**

- [WEAPON,CRIT,BUGFIX] Panthera / Simulor: Panthera primary crit set to 10% as intended; Simulor displays 2% crit and 30% status; Synoid Simulor 5% crit and 35% status
- [ABILITY,MELEE,BUGFIX] Octavia Amp: Fixed Amp not removing melee damage bonus

**2017-04-05, Update 20.1**

- [ABILITY,CRIT] Mirage Eclipse and Prism: Eclipse sees light more often (heavier damage); Prism damage and range +15-20% average
- [WEAPON,CRIT] Buzlok: +50% crit chance vs Beacon changed to additive instead of multiplicative
- [FACTION,ABILITY] Kuva Jester: Now take normal ability damage when attached to Kuva Guardian or player

**2017-04-07, Hotfix 20.1.1**

- [WEAPON] Panthera: Damage and clip reduced (no numbers given)

**2017-04-12, Update 20.2**

- [ABILITY,MOD,DOT,CRIT,MELEE] Warframe augments: Pyroclastic Flow: Fire Walker 150% of damage as fire trail; Navigator: +10% crit per hit up to 50%; Beguiling Lantern: attracted enemies take +100% melee damage
- [SHIELDS,ABILITY] Limbo Rift: Entering the Rift now removes shields; exiting starts shield recharge delay

**2017-04-19, Hotfix 20.2.3**

- [ABILITY,BUGFIX] Chroma Vex Armor: Fixed Chroma dealing no damage with Vex Armor active
- [ABILITY,SHIELDS,HEALTH] Limbo Cataclysm: Damage 25% at full bubble size to 100% at smallest; scaling uses average instead of total health+shield

**2017-04-20, Hotfix 20.2.4**

- [ABILITY,BUGFIX] Octavia Mallet: Fixed Mallet damage originating where it spawned instead of current position

**2017-04-26, Update 20.3**

- [ABILITY,SCALING,STATUS,ARMOR] Oberon rework: Smite damage scales with enemy level; Hallowed Ground gains status chance; Reckoning does bonus damage to Radiation-affected enemies and Armor debuffs on Hallowed Ground
- [WEAPON,CRIT,STATUS] Zenith: Primary damage 20 -> 30, status 10% -> 30%; secondary damage 120 -> 150, crit 22% -> 35%
- **R** [RELOAD,MOD] Battery weapons: Weapons using Batteries as clips are now affected by reload speed mods
- [ABILITY,ARMOR,BUGFIX] Chroma Vex Armor: Fixed unmodded damage multiplier stat displaying 100% too high

**2017-04-27, Hotfix 20.3.1**

- [ABILITY] Oberon Smite: Projectile damage 20% -> 35% of target max health+shield; base damage added

**2017-05-04, Update 20.4**

- [WEAPON,RELOAD] Cycron: Battery recharge delay halved when magazine is not empty

**2017-05-05, Hotfix 20.4.2**

- [COMPANION,MOD,STATUS] Self Destruct Sentinel mod: Now forces knockdown proc on explosion; fixed synergy with Regen/Sacrifice

**2017-05-05, Hotfix 20.4.3**

- [WEAPON,BUGFIX] Sonicor: Fixed skyrocketing enemies with high Blast build (to be reverted next hotfix); mods renamed Explosion -> Blast

**2017-05-18, Hotfix 20.5.2**

- [COMPANION,ARMOR,BUGFIX] Sharpened Claws: Fixed Kavat mod giving back armor removed by 4 Corrosive Projections

**2017-05-24, Update 20.6**

- [WEAPON,AOE,BUGFIX] Mutalist Quanta: Removed unintended 25 Impact AoE when orb expires (still 100 Electrical)
- [ABILITY,BUGFIX] Banshee Sound Quake: Fixed doing slightly less damage at low frame-rates (1.7% at 30 FPS)

**2017-05-25, Hotfix 20.6.1**

- [ABILITY,ARMOR,AOE] Oberon Hallowed Ground and Reckoning: Range mods apply 75% to range and 75% to arc angle (before 25%/75%); Reckoning armor debuff based on base armor instead of current

**2017-05-30, Hotfix 20.6.2**

- [WEAPON,ELEMENTS,MELEE] Ack and Brunt: Blocking now gains elemental damage from the elemental type blocked

**2017-06-07, Update 20.7**

- [ABILITY,ELEMENTS,STATUS] Excalibur, Chroma, Volt augments: Chromatic Blade: damage type by energy colour and +50% status; Guided Effigy 2000 damage/s; Transistor Shield adds absorbed damage to Static Discharge
- [ABILITY,AOE,BUGFIX] Frost Freeze: Fixed Freeze not doing AoE damage

**2017-06-14, Hotfix 20.7.1**

- [MOD] Health Conversion: Now activates on taking damage rather than getting hit (invincible frames no longer consume it)

**2017-06-29, Update 21.0**

- [ABILITY,FIRERATE,RELOAD] Harrow Penance: Sacrifices shields for boosted reload and fire rate; damage dealt converts to health for Harrow and allies (no numbers given)
- [ABILITY,CRIT,HEADSHOT] Harrow Covenant: Absorbs enemy damage and converts it into a crit chance bonus stacking up to 2x for allies; headshots amplify it further
- [WEAPON,STATUS,HEADSHOT,CRIT] Scourge / Knell: Scourge: Corrosive spear gun, high punch through, guaranteed status. Knell: single-shot sidearm, 100% ammo efficiency 3s, +0.5x crit damage per headshot up to 3 stacks
- **R** [CRIT,FORMULA] Orange crit tier: New orange crit tier: crit level 100.01-200% shows orange, red now starts at 200.01%+ (previously red at 100%); stated as visual change only
- [WEAPON,CRIT,MELEE] Kestrel: Crit chance 5% -> 10%, damage 30 -> 35, crit multiplier 1.5 -> 2
- [WEAPON,CRIT,MELEE] Glaive: Crit chance 5% -> 10%, damage 35 -> 45, crit multiplier 1.5 -> 2
- [WEAPON,STATUS,ELEMENTS,MELEE] Cerata: Status chance 25% -> 30%, damage 35 -> 44, recall discharge damage type changed to Toxin
- [WEAPON,CRIT,STATUS,ELEMENTS,MELEE] Orvius: Status chance 10% -> 15%, crit chance 10% -> 15%, damage 50 -> 70, recall discharge changed to Ice
- [WEAPON,CRIT,STATUS,MELEE] Halikar: Status 15% -> 20%, crit chance 5% -> 10%, crit multiplier 1.5 -> 2, damage 35 -> 45
- [WEAPON,CRIT,STATUS,MELEE] Glaive Prime: Status 20% -> 30%, crit chance 5% -> 15%, crit multiplier 1.5 -> 2, damage 45 -> 50
- [ARMOR,HEALTH] Grineer Drahk / Feral Kubrow: Drahk armor and health lowered (no numbers); Feral Kubrow armor reduced to 50
- [HEADSHOT] Headshot hitboxes: Adjusted Grineer shoulder pad hitboxes so they stop blocking headshots; Corpus Ospreys can now take headshots; head hitboxes audited across enemies
- [MOD,ARCANE] Avenging Truth: Stored damage buffed to 20/30/40/50% from 10/15/20/25%
- [EXIMUS] Exterminate Eximus spawns: Eximus or special mini-boss enemies now spawn at intervals as more enemies are killed in Exterminate
- [WEAPON,FALLOFF,STATUS] Bronco / AkBronco: Damage 15 -> 38, new falloff 7m-14m with min damage 10, status 14% -> 20%
- [WEAPON,FALLOFF,STATUS,CRIT] Bronco Prime: Damage 20 -> 50, new falloff 9m-18m min 13, status 17.5% -> 22%, crit multiplier 1.5 -> 2
- [WEAPON,FALLOFF,STATUS] Brakk: Damage 15 -> 20, falloff reduced to 11m-22m min 8, status 10% -> 15%
- [WEAPON,FALLOFF,STATUS] Detron: Damage 15 -> 40, new falloff 13m-26m min 14, status 10% -> 20%
- [WEAPON,FALLOFF] Twin Rogga: Damage 20 -> 40, new falloff 10m-20m min 10
- [WEAPON,FALLOFF,STATUS,CRIT] Mara Detron: Damage 20 -> 30, new falloff 16m-32m min 15, status 10% -> 20%, crit chance 2.5% -> 5%
- [WEAPON,FALLOFF] Kohmak / Twin Kohmak: Damage 8 -> 17, falloff reduced to 12m-24m min 5; Twin Kohmak fire rate also 5 -> 8
- [WEAPON,FALLOFF] Ak Bronco Prime: Damage 20 -> 50, new falloff 9m-18m min 13
- [WEAPON,FALLOFF] Pyrana: Damage 9 -> 22, new falloff 15m-30m min 6
- [WEAPON,CRIT,STATUS] Lato / AkLato: Damage 18 -> 30, crit chance 5% -> 10%, status 1% -> 3%
- [WEAPON,STATUS] Furis / AkFuris: Damage 15 -> 20, status 1% -> 8%
- [WEAPON,CRIT] Lex / AkLex: Damage 70 -> 130, crit chance 15% -> 20%
- [WEAPON,CRIT,STATUS] Sicarus: Damage 30 -> 40, crit chance 10% -> 15%, status 2% -> 5%
- [WEAPON,CRIT] Lato Vandal: Damage 20 -> 50, crit chance 8% -> 20%
- [WEAPON,CRIT,STATUS] Dex Furis: Damage 15 -> 16, crit chance 8% -> 10%, status 5% -> 20%
- [WEAPON,CRIT,STATUS] Lato Prime: Damage 22 -> 37, crit chance 5% -> 30%, status 5% -> 20%
- [WEAPON,CRIT,STATUS] Sicarus Prime: Damage 40 -> 50, crit chance 20% -> 25%, status 10% -> 20%
- [WEAPON,STATUS] Daikyu: Damage 350 -> 500, status 45% -> 50%, added 100% knockback status effect
- [WEAPON,CRIT] Stradavar: Full-auto damage 25 -> 28, auto-mode crit chance 10% -> 15%
- [WEAPON,BEAM,CRIT,STATUS,AOE] Opticor: Added 1m innate punch through, status 15% -> 20%, crit chance 15% -> 20%, crit multiplier 2 -> 2.5x, thicker beam collision
- [BUGFIX,MELEE,SLAM] Client melee slam: Fixed melee slam attack dealing double damage for Clients
- [BUGFIX,WEAPON,BEAM] Opticor / Limbo Stasis / Volt shield: Fixed Opticor exploding on Volt Electric Shield instead of passing through and amplifying; Opticor and Ferrox dealing no damage when fired inside Limbo Stasis
- [BUGFIX,ELEMENTS] Impact status icon / stacking buffs: Fixed stacking buffs not being removed properly when they hit 0
- [BUGFIX,ABILITY] Octavia Amp: Fixed master volume of 0 affecting Octavia's Amp damage output
- [BUGFIX,MOD,MULTISHOT] Fissure Weapon / Magnum Force: Fixed Fissure Weapon buff not applying to alt fire on some weapons; Magnum Force on Castanas with multishot giving pin-point accuracy
- [BUGFIX,EXIMUS,SCALING] Boiler minions / armor integrity: Fixed Infested Boiler minions always spawning at level 10; host taking extra damage at 0 armor integrity in Jordas Verdict
- [BUGFIX,ABILITY] Mirage Hall of Mirrors: Fixed explosive projectiles detonating almost immediately causing self damage
- [BUGFIX,MELEE,COMBO] Sarpa Bullet Dance combo: Fixed issues chaining Samba Slash combo with Sarpa and Bullet Dance
- [BUGFIX,HEADSHOT] Eximus Suda death squad: Fixed Cephalon Suda death squads not being Eximus units

**2017-06-29, Hotfix 21.0.2**

- [BUGFIX,STATUS] Chains of Harrow Slash: Fixed certain Chains of Harrow quest enemies having a high chance of applying Slash procs
- [BUGFIX,FIRERATE,WEAPON] Dread fire rate mods: Fixed the Dread not being affected by fire rate mods
- [BUGFIX,HEADSHOT,WEAPON] Opticor headshots: Fixed Opticor headshots not counting as headshots

**2017-06-30, Hotfix 21.0.3**

- [ABILITY,CRIT] Harrow Covenant: Damage required per crit chance bonus lowered from 100 to 80
- [BUGFIX,WEAPON] Opticor in Snow Globe: Fixed Opticor unable to damage enemies outside Frost's Snow Globe when fired from inside

**2017-07-05, Hotfix 21.0.4**

- [ABILITY,FIRERATE,RELOAD] Harrow Penance: Duration from shields +25%, fire rate bonus 25% -> 35%, reload speed 50% -> 70%
- [ABILITY] Harrow Thurible: Energy channeling 50% faster and now affected by Natural Talent
- [ABILITY,CRIT] Harrow Covenant: Crit bonus per 100 damage 1.25% -> 1.5%
- [BUGFIX,WEAPON] Opticor punch through: Fixed Opticor not having its 1m punch through
- [BUGFIX] Rift damage: Fixed being able to damage enemies outside the Rift while inside it
- [BUGFIX,MELEE,WEAPON] Sheev, Mire, Hate attack speed: Fixed Sheev, Mire and Hate having unintentionally reduced attack speeds
- [BUGFIX,HEADSHOT] Eviscerator hitproxy: Fixed bad hitproxy on back of Arid and Forest Eviscerators blocking headshots from behind

**2017-07-06, Hotfix 21.0.5**

- [WEAPON] Opticor: Charge time reduced 2.5 -> 2 seconds

**2017-07-13, Hotfix 21.0.7**

- [WEAPON,BEAM,AOE,CRIT] Opticor: Beam now thicker; AoE radius 3m -> 5m; crit chance and crit multiplier now apply to AoE; ammo capacity reduced to 200; fixed unable to kill inside Nullifier bubble/Eximus snow globe

**2017-07-13, Hotfix 21.0.8**

- [BUGFIX,ABILITY] Mesa Peacemaker: Fixed low FPS affecting Peacemaker damage per second

**2017-07-17, Hotfix 21.0.9**

- [WEAPON,CRIT,AOE,MOD] Opticor: Now benefits from crit chance and crit multiplier mods for the radial AoE too (beam already did)
- [WEAPON,AOE,MOD] Panthera alt-fire: Alt-fire now benefits from explosion radius mods
- [COMPANION] Smeeta Kavat: Operators now affected by Smeeta Kavat Mischief/Charm buffs

**2017-07-19, Update 21.1**

- [BUGFIX,WEAPON,STATUS] Cerata: Fixed Cerata having 20% status chance when it should be 30%
- [BUGFIX,FIRERATE,MOD] Artemis Bow fire rate: Fixed primary fire rate mods applying 3x to Ivara's Artemis Bow instead of 2x; Riven fire rate also applied wrongly
- [BUGFIX,STATUS,DOT] Viral on players: Fixed Viral status effects being able to kill you outright or put you into bleedout

**2017-07-20, Hotfix 21.1.1**

- [BUGFIX,FACTION,STATUS,ABILITY] Faction mods vs debuffed enemies: Fixed enemies under Nyx Chaos, Loki Radial Disarm, Naramon Mind Spike and Radiation procs not taking increased damage from faction mods

**2017-07-26, Update 21.2**

- [BUGFIX,FIRERATE,MOD] Artemis Bow fire rate: Fixed (again) primary fire rate mods applying 3x to Artemis Bow instead of 2x
- [BUGFIX] Client damage: Fixed Clients dealing more damage to Lephantis than Host, and clients sometimes not dealing the right amount of damage

**2017-08-01, Hotfix 21.2.1**

- [COMPANION,WEAPON] Corpus Tech / Swarmer: Corpus Tech fire rate 750 -> 600 shots/min and damage 45 -> 25; Swarmer damage (Comba and Scrambus) reduced (no numbers)
- [BUGFIX,ABILITY] Harrow Thurible / Octavia: Thurible now reflects actual buff amount when Power Strength changes during channel; fixed empty Mandachord making Octavia deal no damage

**2017-08-02, Update 21.3**

- [BUGFIX] Lua Security Eye: Fixed Lua Security Eye dealing no damage on direct hits

**2017-08-04, Hotfix 21.3.1**

- [WEAPON] Tenora: Magazine 80 -> 150 (later in same hotfix a fix line says 50 -> 70)
- [WEAPON,FIRERATE] Akbronco Prime: IPS damage matched to Bronco Prime, magazine 6 -> 8, fire rate 8.33 -> 5.5
- [WEAPON,AOE] Javlok alt fire: AoE explosion 1s after impact, consumes ammo and AoE damage +20% per round in mag when thrown, ammo pool reduced to 300

**2017-08-04, Hotfix 21.3.2**

- [WEAPON,STATUS] Akbronco Prime / Bronco Prime: Akbronco Prime status restored to 30%; Bronco Prime status raised to 30%

**2017-08-10, Update 21.4**

- [ABILITY,SHIELDS,ARMOR] Hydroid base stats: Shield 345 -> 375, armor 65 -> 200
- [ABILITY,DOT] Hydroid Undertow / Tempest Barrage: Undertow submerged enemies take damage per second increasing each second; Tempest Barrage can be charged for more explosions and damage (no numbers)

**2017-08-11, Hotfix 21.4.2**

- [BUGFIX,WEAPON] Javlok infinite ammo: Fixed Javlok consuming ammo for throws while Void Fissure reactant (infinite ammo) buff active

**2017-08-29, Update 21.6**

- [COMPANION,HEALTH] Wyrm Prime: Base health 100 -> 225
- [WEAPON,RELOAD] Javlok: Reload can be interrupted by throwing; can throw after emptying primary fire without waiting for reload
- [BUGFIX,MOD,ARCANE] Growing Power scaling: Fixed Growing Power scaling indefinitely for Clients

**2017-09-09, Update 21.7**

- [WEAPON,STATUS] Arca Plasmor / Scisco / Titron: New weapons: Plasmor shotgun with radiation on survivors, Scisco ramps damage to max after 5 hits, Titron builds charge per kill released with slams (no numbers)

**2017-09-12, Hotfix 21.7.1**

- [BUGFIX,WEAPON,HEADSHOT] Arca Plasmor weak spots: Fixed Arca Plasmor not damaging enemy weak spots (Lephantis, Sargas Ruk)
- [BUGFIX,ELEMENTS,WEAPON] Lenz vs Snow Globe: Fixed Lenz shot from outside Frost Snow Globe applying Blast twice instead of Cold then Blast

**2017-10-12, Update 22.0**

- [MOD,WEAPON] Target Acquired / Spring-Loaded Blade / Kinetic Diversion: New mods: Target Acquired sniper +60% headshot multiplier; Spring-Loaded Blade +30% melee range for 24s on status; Kinetic Diversion Archwing converts +40% damage on health to energy
- [MOD] Augur / Vigilante / Gladiator sets: New mod sets with set bonuses for abilities, guns and melee; stats scale with rank (no numbers)
- [MELEE,COMBO] Naramon Power Spike: Melee combo counter now decays over time (focus node)
- [ABILITY,CRIT,STATUS] Operator Focus 2.0 nodes: Naramon: Executing Dash raises finisher damage, Surging Dash damage wave, Void Stalker raises melee crit chance. Zenurik/Madurai/Unairu: Void Static, Meteoric Dash, Flame Blast, Phoenix Talons physical dmg, Phoenix Spirit elemental dmg, Sundering Dash armor strip, Crippling Dash damage reduction (no numbers)
- [ARMOR,HEALTH] Operator damage reduction: In Operator mode Warframe has 90% damage reduction if an ability is active during Transference, otherwise invulnerable
- **R** [FALLOFF,FORMULA] Long-range damage falloff: Most weapons get damage falloff only beyond 300m; snipers fall off from 400m to 600m with damage reduced to 50% past 600m; trace fire distance reduced to 300m except snipers (1000m)
- **R** [WEAPON,COMBO,MULTISHOT] Sniper combo changes: Snipers get 1m punch through; combo loses 1 count at timeout or on miss instead of all; multishot bullets count as own hits; combo duration reduced to 2s (Lanka 6s)
- [WEAPON,HEADSHOT] Vectis: Zoom damage bonuses (+10%/+15%) replaced with +30%/+50% headshot damage
- [WEAPON,HEADSHOT,FIRERATE] Vectis Prime: Fire rate 1.5 -> 2.67, zoom damage +15%/+20% replaced with +35%/+55% headshot damage, next round chambered immediately
- [WEAPON,HEADSHOT,FIRERATE] Snipetron / Snipetron Vandal: Fire rate 1.5 -> 2, zoom damage bonuses replaced with +30%/+50% headshot damage
- [WEAPON,FIRERATE] Rubico: Fire rate 1.5 -> 2.67
- [WEAPON,HEADSHOT] Vulkar: Zoom damage bonuses replaced with headshot bonuses +35%/+55%/+70% at zoom levels 1/2/3
- [WEAPON,HEADSHOT,FIRERATE] Vulkar Wraith: Fire rate 1.5 -> 2, zoom damage replaced with +35%/+55%/+70% headshot damage
- [WEAPON] Lanka: Charge rate 1.5 -> 1
- [WEAPON,CRIT,STATUS] Vasto Prime: Damage 60 -> 70, status 15% -> 20%, crit chance 15% -> 20%
- [STATUS] Magnetic status: Magnetic procs now drain energy over time instead of draining all at once
- [ARMOR,COMPANION] Sharpened Claws Kavat mod: Armor debuff now applies only when damage is actually dealt
- [FACTION,HEALTH] Grineer Blunts / Kela De Thaym: Blunts take only melee damage with passive health drain; Kela De Thaym no longer weak to finishers
- [BUGFIX,MOD,ABILITY,CRIT] Covenant Power Strength: Fixed Power Strength mods not applying to Harrow Covenant crit chance scaling
- [BUGFIX,WEAPON,STATUS,DOT] Mutalist Cernos / Scourge: Fixed Cernos quick-shot poison clouds doing more damage than charged (also shortened duration); Scourge now affected by Adhesive Blast and Firestorm
- [BUGFIX,ABILITY] Frost Avalanche: Fixed Avalanche damage delayed on enemies already in a reaction animation

**2017-10-13, Hotfix 22.0.2**

- [FACTION,AOE,SCALING] Mortar / Bombard / Bomber enemies: Mortar AoE 150 -> 40; Bombard mortar impact 25 -> 17, AoE 50 -> 25; Bomber bombs impact 25 -> 20, AoE 35 -> 30, radius 15 -> 12; rockets impact 15 -> 12, AoE 20 -> 17; Bomber armor 500 -> 450, health 5000 -> 4500
- [FACTION,ARMOR,HEALTH] Grineer Dropship Turrets: Base armor 50 -> 100, base health 600 -> 650
- [ABILITY,ARMOR] Operator first Amp: First Amp now strips resistances correctly

**2017-10-16, Hotfix 22.0.3**

- [FACTION,ARMOR,HEALTH] Tusk Bomber: Armor 450 -> 225, base health 4500 -> 3500
- [HEALTH,SHIELDS] Teralyst auras: Teralyst no longer affected by auras that change max health or shields

**2017-10-17, Hotfix 22.0.5**

- [WEAPON] Operator Amp: Damage of the basic Amp increased (no numbers given)

**2017-10-18, Hotfix 22.0.6**

- **R** [MELEE,COMBO,FORMULA] Melee combo counter: Counter now decays out of combat by X every few seconds instead of depleting fully

**2017-10-19, Hotfix 22.0.7**

- [BUGFIX,COMBO] Power Spike / sniper combo: Fixed Naramon Power Spike affecting sniper combo counter decay

**2017-10-23, Hotfix 22.0.9**

- [WEAPON] Amp prisms and scaffolds: Damage of all Amp prisms and scaffolds increased and Amp self-damage reduced (no numbers given)
- [BUGFIX,RELOAD] Fusilai reload: Fixed Fusilai sometimes reloading very slowly

**2017-10-25, Update 22.1**

- [WEAPON,CRIT,STATUS] Amp braces: Clapkra brace energy ammo 20 -> 40; Lohrin brace boosts crit and status chance by 12% each
- [STANCE,MELEE] Twirling Spire: Damage of Spiraling Pinnacle, Summit Plunge and Vaulting Apex combos increased (no numbers)
- [BUGFIX,WEAPON,HEADSHOT] Vulkar / Vulkar Wraith: Corrected headshot bonus to zoom1 35%, zoom2 55%

**2017-10-27, Hotfix 22.1.1**

- [BUGFIX,ABILITY] Madurai Void Strike / Phoenix Spirit: Fixed Void Strike damage increase not applying to Warframes; Phoenix Spirit not boosting Flame Blast elemental damage

**2017-11-01, Update 22.2**

- [WEAPON,MELEE] Zaw parts: Kwath/Kroostra additional damage 9 -> 14; Mewan/Kronsh base damage 81 -> 86; Ruhang extra 9 -> 14; Ruhang II 18 -> 28; Ooltha crit 22% -> 18%; Mewan status 22% -> 18%
- [BUGFIX,MOD] Zaw Rivens: Fixed Zaw Rivens having lower stats than their disposition indicated, an overall 50% Zaw Riven buff
- [BUGFIX,ABILITY] Rhino Iron Skin / Covenant: Fixed Iron Skin absorbing damage instead of Harrow Covenant if cast first

**2017-11-11, Hotfix 22.2.5**

- [BUGFIX,MELEE,ARCANE] Exodia Triumph: Fixed unintended Channeling Efficiency bonus on Exodia Triumph on top of intended channeling damage

**2017-11-15, Update 22.3**

- [BUGFIX,STATUS] Operator Void Beam: Fixed applying non-Operator status effects to Sentients with Void Beam; fixed Riven stats not applying to Zaws with stances

**2017-11-23, Update 22.4**

- [ABILITY] Mirage Sleight of Hand: Now spawns a jewel attracting enemies; jewel damage, blind duration and range scale with ability rank (no numbers)
- [BUGFIX,MELEE] Glaive Prime self-damage / sniper combo: Fixed self-damage with Whirlwind, Power Throw and Quick Return on Glaive Prime; fixed sniper combo counter not ticking down when firing unscoped

**2017-11-30, Update 22.5**

- [ABILITY] Volt Electric Shield / Discharge: Removed passive 5 energy/s drain while moving with the shield; Discharge base DPS 450 -> 750 at max rank (later reverted in 22.6)

**2017-11-30, Hotfix 22.5.1**

- [BUGFIX,WEAPON] Hitscan punch through: Fixed hitscan weapons not passing through invisible walls and surfaces without punch through mods

**2017-12-07, Update 22.6**

- [ABILITY,SHIELDS,ARMOR] Operator Focus: Vazarin / Unairu / Madurai: Guardian Blast max shields 100 -> 160; Void Spines reflect 100% at max (from 25%); Stone Skin flat 60 armor for Warframe and Operator; Void Strike keeps accumulating over uses up to 8 attacks
- [ABILITY,ARMOR] Gara Mass Vitrify: No longer invulnerable; wall breaks and explodes as it absorbs damage; absorb amount scales with Power Strength and Armor, explosion with Power Strength; no duration
- [ABILITY] Volt Electric Shield / Discharge: Shield energy cost 1 per 1m -> 1 per 4m; announced Discharge buff (22.5) was not shipped
- [COMPANION,STATUS] Hunter Command: Companion focuses on an enemy for set duration after your first Slash proc on it (no numbers)
- [BUGFIX,MOD,ARCANE,BEAM] Iron Vault / Blast knockback: Fixed Iron Vault range scaling with Exodia Contagion; Blast damage launching enemies too far

**2017-12-08, Hotfix 22.6.1**

- [BUGFIX,STATUS,ARMOR] Corrosive status: Fixed Corrosive status effect having no effect

**2017-12-12, Update 22.7**

- [BUGFIX,ABILITY,COMBO] Octavia Mallet + Resonator: Fixed Clients not getting combo bonus damage boost from Mallet with Resonator

**2017-12-21, Update 22.8**

- [FACTION,STATUS] Ambulas: Now immune to Viral damage

**2018-01-04, Hotfix 22.8.2**

- [WEAPON] Quartakk: Added 0.5m punch through

**2018-01-09, Hotfix 24.2.7**

- [BUGFIX,ABILITY,MOD] Mesa Shooting Gallery / Arch-Gun Ammo Chain: Fixed Shooting Gallery applying to Operator damage; Arch-Gun Ammo Chain ammo bonus applying to primary weapon; exalted weapon Arsenal damage stats wrong
- [ABILITY] Nova Molecular Prime / Inaros Desiccation Curse / Khora Venari: Primed enemies restore a Null Star charge on death (100% chance for a second); finisher on blinded enemy 75% chance of Sand Shadow; Venari respawn 150s, -4s per kill

**2018-01-11, Hotfix 22.8.3**

- [BUGFIX,ABILITY,ARMOR] Gara Splinter Storm / Shred: Fixed Splinter Storm not damaging while invisible; Shred reducing Vauban armor instead of enemies
- [BUGFIX,RELOAD,WEAPON] Corinth alt-fire / Granmu Prism / Tactical Reload: Fixed alt fire short-circuiting reload loops (Corinth); Granmu Prism firing faster than intended via Void Blast cancels; Tactical Reload not working on Quartakk for Clients

**2018-01-17, Update 22.9**

- [WEAPON,FIRERATE] Quartakk: Fire rate 6.32 -> 12.67, damage 51 -> 27
- [WEAPON] Stubba / trace distance: Stubba ammo pool 285 -> 399; Sarpa and Redeemer trace distance reduced to 300m
- [ABILITY,HEALTH] Nova Null Star: Each active particle gives +5% damage reduction to Nova health, stacking up to 90%
- [BUGFIX,MELEE] Excalibur passive with Zaw / Corinth reload: Fixed Excalibur passive not adding damage with sword or rapier Zaw; Corinth alt fire during first-bullet reload reloading only 1 bullet

**2018-01-25, Update 22.10**

- [ABILITY,FIRERATE] Titania Razorwing Blitz: Max rank: +25% flight speed and +25% fire rate for 8s on ability use, stacking up to 4 times
- [ABILITY,CRIT,HEADSHOT] Harrow Lasting Covenant: Max rank: headshot kills extend Covenant crit chance bonus duration by 3s
- [ABILITY,AOE,ELEMENTS] Nidus Larva Burst: Max rank: reactivate Larva to detonate dealing 300 Toxin damage in 5m, stacking per enemy grabbed
- [FACTION,ARMOR,HEALTH] Vay Hek / turrets: Vay Hek Terra Frame armor 225 -> 200; damage cap while drone active 10% -> 25% of health; Grineer Auto Turret health 1250 -> 1100; Dropship Turret health 650 -> 550, armor 100 -> 75
- [WEAPON,HEADSHOT] Arca Plasmor: Headshots no longer deal bonus damage (bug made them deal 0, fixed in 22.10.3)
- [BUGFIX,STATUS,DOT] Ash Shuriken Slash / Spores: Fixed Shuriken on knocked-down enemy causing Slash to tick several times a second; fixed melee appearing to deal 0 damage to Spores targets; Viral status expiry on capture targets

**2018-01-26, Hotfix 22.10.2**

- [BUGFIX,ARMOR,ABILITY] Ragdolled enemies / Seeking Shuriken: Fixed unconscious or ragdolled enemies not taking damage on clients; Seeking Shuriken not reducing target armor; Metronome infinite buff

**2018-01-29, Hotfix 22.10.3**

- [BUGFIX,WEAPON,HEADSHOT] Arca Plasmor headshots: Fixed Arca Plasmor dealing 0 damage on headshots

**2018-01-31, Update 22.11**

- [BUGFIX,ABILITY] Octavia Resonator: Fixed Resonator not dealing damage to enemies following it

**2018-02-09, Update 22.12**

- [ABILITY,ARMOR,FACTION] Atlas Petrify / Rubble: Petrify now single cast instantly petrifying; petrified enemies take increased damage from all sources; rubble restores health or temporary armor; Landslide contact radius 1.5m -> 2m (no damage numbers)
- **R** [ABILITY,FORMULA,OVERGUARD] Chroma Vex Armor: Boosts now apply before upgrades instead of after (was multiplicative with mods, compound elements doubled); includes overshields; becomes aura affecting allies; magnitude of boost lowered; fixes zero damage bug
- [ABILITY,DOT] Banshee Sound Quake / Ember / Chroma Fireball: Damage output now affected by Vex Armor Fury; Ember World on Fire cost and damage scale up to double over 10s with radius halving; Fireball chargeable for more damage with napalm flame
- [ABILITY,ELEMENTS] Fire Blast: Adds heat damage to allies' weapons firing through it
- [ABILITY,SHIELDS,HEALTH] Gara Mass Vitrify / Mirage Eclipse / Mag Polarize and Crush: Vitrify wall health scales with health and shields of enemies glassed; Eclipse duration matches Hall of Mirrors; Polarize shards scale with power strength and damage dealt; Crush heals shields
- [ABILITY] Volt Discharge: Damage cap removed, base damage 750 -> 1200, damage and stun halved for enemies further away
- [ABILITY,ELEMENTS] Tail Wind / Tornado: Tail Wind does more damage; Dive Bomb augment now adds 25% Tail Wind damage per enemy hit; Tornado default damage type Magnetic -> Physical, element chosen by largest amount absorbed
- **R** [WEAPON,FORMULA] Mastery Rank weapon rebalance: All weapons re-sorted into MR groups (0-3, 4-6, 7-9, 10-12, 13-15) with minimum DPS and crit/status split; buffs to many weapons; beam weapons not yet included
- [WEAPON,CRIT,STATUS] Braton: Damage 20 -> 24, status 5% -> 6%, crit chance 10% -> 12%
- [WEAPON,CRIT,STATUS] Latron: Status 10% -> 12%, crit chance 10% -> 12%
- [WEAPON,CRIT,STATUS] Hind: Primary: status 10% -> 15%, crit chance 5% -> 7%; alt fire: crit chance 10% -> 15%, status 20% -> 10%
- [WEAPON,CRIT,STATUS] Burston: Status 10% -> 18%, crit chance 5% -> 6%, crit multiplier 1.5x -> 1.6x
- [WEAPON,CRIT,STATUS] Karak: Damage 27 -> 29, status 7% -> 15%, crit chance 3% -> 9%
- [WEAPON,CRIT,STATUS] Boltor: Status 10% -> 14%, crit chance 5% -> 10%, crit multiplier 1.5x -> 1.8x
- [WEAPON,CRIT,STATUS] Tetra: Damage 30 -> 32, status 10% -> 20%, crit chance 3% -> 4%
- [WEAPON,CRIT,STATUS] Gorgon: Status 5% -> 9%, crit chance 10% -> 17%
- [WEAPON,CRIT,STATUS,RELOAD] Dera: Damage 22 -> 30, status 10% -> 22%, crit chance 2.5% -> 8%, crit multiplier 1.5x -> 1.6x, reload 2.37s -> 1.8s
- [WEAPON,STATUS] Prisma Tetra: Damage 35 -> 38, status 15% -> 24%
- [WEAPON] Sybaris / Soma: Sybaris damage 70 -> 80; Soma damage 10 -> 12
- [WEAPON,CRIT,STATUS] Braton Vandal: Status 10% -> 16%, crit chance 10% -> 16%, ammo capacity to 550
- [WEAPON,CRIT] Hema: Damage 45 -> 47, crit chance 7.5% -> 11%, no longer uses rifle ammo
- [WEAPON,CRIT] Attica: Crit multiplier 2x -> 3x, damage 125 -> 80
- [WEAPON,CRIT,STATUS] Stradavar: Auto: status 5% -> 12%, crit 15% -> 24%; semi: status 15% -> 16%, crit 20% -> 28%
- [WEAPON,CRIT,STATUS] Karak Wraith: Damage 30 -> 31, status 15% -> 25%, crit chance 5% -> 13%
- [WEAPON,CRIT,STATUS] Braton Prime: Status 20% -> 26%, crit chance 10% -> 12%, ammo capacity to 600
- [WEAPON,CRIT,STATUS,RELOAD] Dera Vandal: Damage 31 -> 32, status 15% -> 30%, crit chance 5% -> 8%, reload 2.37s -> 1.8s
- [WEAPON,CRIT,STATUS,ELEMENTS] Harpak: Harpoon damage 50 -> 100, type 100% Puncture -> 40% Impact/50% Puncture/10% Slash, harpoon gets 17% status, 20% crit, 2.3x crit dmg; main status 10% -> 17%, crit mult 2x -> 2.3x
- [WEAPON,CRIT,RELOAD] Grinlok: Damage 120 -> 187, crit multiplier 2x -> 2.5x, reload 2.1s -> 1.7s
- [WEAPON,CRIT,STATUS] Gorgon Wraith: Status 15% -> 21%, crit chance 10% -> 15%, crit multiplier 1.5x -> 1.9x, ammo capacity to 900
- [WEAPON] Paracyst: Damage 30 -> 33
- [WEAPON,CRIT,STATUS] Latron Wraith: Damage 55 -> 60, crit chance 25% -> 26%, crit multiplier 2.5x -> 2.8x, status 15% -> 14%
- [WEAPON,CRIT,STATUS] Panthera: Primary: status 20% -> 24%, crit chance 10% -> 12%
- [WEAPON,CRIT] Baza: Crit multiplier 2.8x -> 3x
- [WEAPON,CRIT,STATUS,FIRERATE] Tenora: Damage 23 -> 24, primary status 15% -> 16%, crit 25% -> 28%, alt crit 33% -> 34%, reaches max fire rate in 16 rounds instead of 25
- [WEAPON,CRIT,STATUS] Burston Prime: Status 15% -> 30%, crit chance 5% -> 18%, crit multiplier 1.5x -> 1.8x, damage 39 -> 36
- [WEAPON,CRIT,STATUS] Tiberon: Status 2.5% -> 16%, crit chance 5% -> 26%, crit multiplier 2x -> 2.4x, damage 60 -> 44
- [WEAPON,CRIT,STATUS] Prisma Gorgon: Status 5% -> 15%, crit chance 15% -> 30%, crit multiplier 2x -> 2.3x, damage 25 -> 23
- [WEAPON,STATUS] Prisma Grakata: Damage 11 -> 15, status 20% -> 21%
- [WEAPON,CRIT,STATUS] Latron Prime: Damage 85 -> 90, status 25% -> 26%, crit chance 15% -> 22%, crit multiplier 2.5x -> 2.8x
- [WEAPON,CRIT,STATUS] Telos Boltor: Status 7.5% -> 16%, crit chance 5% -> 30%, crit multiplier 2x -> 2.4x, damage 50 -> 30
- [WEAPON,FIRERATE,RELOAD] Quartakk: Damage 27 -> 49, reload 1.7s -> 1.9s, fire rate decreased (no numbers)
- [WEAPON,STATUS] Zenith: Status 30% -> 34%
- [WEAPON,CRIT,STATUS] Supra: Status 5% -> 30%, crit chance 2.5% -> 12%, crit multiplier 1.5x -> 1.8x, damage 45 -> 40
- [WEAPON,CRIT,STATUS] Boltor Prime: Status 10% -> 32%, crit chance 5% -> 12%, damage 55 -> 46
- [WEAPON,CRIT,STATUS] Supra Vandal: Status 5% -> 30%, crit chance 2.5% -> 16%, crit multiplier 1.5x -> 2x, damage 45 -> 40
- [WEAPON,CRIT] Ferrox: Crit chance 30% -> 32%, crit multiplier 2.5x -> 2.8x
- [WEAPON,STATUS] Drakgoon: Quick shot 35 -> 40 per pellet; charged status 10% -> 23%, charge time 1s -> 0.5s, charged damage 90 -> 70 per pellet
- [WEAPON,CRIT] Kohm: Crit chance 10% -> 11%, crit multiplier 2 -> 2.3x
- [WEAPON,CRIT,STATUS] Tigris / Sancti Tigris: Tigris status 25% -> 28%, crit chance 5% -> 10%; Sancti Tigris status 25% -> 28%
- [WEAPON,CRIT,STATUS,RELOAD] Sobek: Status 15% -> 27%, crit chance 10% -> 11%, reload 4s -> 2.7s
- [WEAPON,CRIT] Strun Wraith: Damage 30 -> 40 per pellet, crit chance 15% -> 18%, crit multiplier 2 -> 2.2x
- [WEAPON] Boar Prime: Damage 23 -> 40 per pellet
- [WEAPON,FIRERATE,RELOAD] Torid / Ogris: Torid fire rate up (no numbers), reload 3s -> 1.7s; Ogris charge speed 0.8 -> 0.3s, fire rate up (no numbers)
- [WEAPON] Scourge: Direct-hit damage 30 -> 70 (primary)
- [WEAPON,CRIT,STATUS] Zarr: Status 20% -> 29%, crit chance 15% -> 17% (primary and alt)
- [WEAPON,RELOAD] Javlok: Direct-hit damage 185 -> 230, reload 2.2s -> 1.9s
- [WEAPON,CRIT,STATUS] Secura Penta: Status 10% -> 26%, crit chance 10% -> 26%, damage 375 -> 300, ammo 30 -> 28
- [WEAPON,CRIT,STATUS] Seer: Damage 85 -> 101, status 10% -> 13%, crit chance 0% -> 5%, crit multiplier 0 -> 1.5x
- [WEAPON,STATUS] Kraken: Damage 45 -> 49, status 10% -> 13%
- [WEAPON,CRIT,STATUS] Kunai: Damage 45 -> 46, status 2.5% -> 8%, crit chance 2.5% -> 8%, crit multiplier 1.5x -> 1.6x
- [WEAPON,CRIT,STATUS] Hikou: Status 2.5% -> 12%, crit chance 2.5% -> 4%, crit multiplier 1.5x -> 1.6x
- [WEAPON,CRIT,STATUS,FIRERATE] Lato / AkLato: Status 3% -> 6%, crit multiplier 1.75x -> 1.8x; AkLato fire rate decreased
- [WEAPON,CRIT,STATUS] Sicarus: Status 5% -> 6%, crit chance 15% -> 16%, damage 40 -> 30
- [WEAPON,STATUS] Furis: Status 8% -> 12%
- [WEAPON,CRIT,STATUS,MULTISHOT] Castanas: Damage 100 -> 160, status 10% -> 22%, crit 5% -> 8%, radius 2m -> 3m, multishot spreads horizontally only, ammo 30 -> 18
- [WEAPON,STATUS,RELOAD] Viper: Damage 16 -> 17, status 1% -> 11%, reload 1.1s -> 0.7s, ammo 420
- [WEAPON,CRIT,STATUS,RELOAD] Twin Gremlins: Damage 30 -> 37, status 10% -> 15%, crit 10% -> 15%, reload 2s -> 1.1s
- [WEAPON,CRIT,STATUS] Vasto: Damage 50 -> 58, status 5% -> 8%, crit 15% -> 20%, crit multiplier 1.5 -> 1.8x
- [WEAPON,CRIT,STATUS] Despair: Damage 55 -> 58, status 2.5% -> 16%, crit 2.5% -> 16%, crit multiplier 1.5 -> 1.6x
- [WEAPON,CRIT,STATUS,FIRERATE] Cestra / Dual Cestra: Fire rate ramps up faster, status 5% -> 20%, crit 2.5% -> 6%, crit multiplier 1.5 -> 1.6x, ammo 210 -> 420 (Dual 480)
- [WEAPON,CRIT,STATUS] Hikou Prime: Damage 32 -> 36, status 15% -> 28%, crit 2.5% -> 6%, crit multiplier 1.5x -> 1.8x
- [WEAPON,CRIT,STATUS] Twin Vipers / Viper Wraith / Twin Vipers Wraith: Twin Vipers damage 16 -> 17, status 1% -> 11%; Wraith variants status 5% -> 9%, crit 18% -> 19%; ammo increased
- [WEAPON,CRIT,STATUS] AkZani: Status 5% -> 14%, crit chance 5% -> 14%, damage 13 -> 12
- [WEAPON,CRIT,STATUS] Angstrum: Direct impact 175 -> 200, status 10% -> 22%, crit 5% -> 16%, ammo 30 -> 18
- [WEAPON,FIRERATE] Afuris: Fire rate decreased (no numbers)
- [WEAPON,CRIT,STATUS] Azima: Status 10% -> 16%, crit chance 10% -> 16%
- [WEAPON,AOE,CRIT,STATUS,ELEMENTS] Kulstar: Contact damage Explosion -> Impact with guaranteed knockdown, 175 -> 200; radial 200 -> 300; status 10% -> 19%, crit 5% -> 17%, crit mult 2x -> 2.3x, ammo 30 -> 15
- [WEAPON,CRIT,STATUS] Spira: Damage 55 -> 82, status 5% -> 8%, crit chance 25% -> 30%
- [WEAPON,CRIT,STATUS] AkStiletto: Damage 18 -> 28, status 15% -> 18%, crit chance 15% -> 18%, crit multiplier 1.5x -> 1.8x
- [WEAPON,CRIT] Tysis: Damage 35 -> 79, crit chance 2.5% -> 3%
- [WEAPON,CRIT,STATUS] Aksomati: Status 5% -> 8%, crit chance 20% -> 24%, ammo 420
- [WEAPON] Pox: Direct impact damage 50 -> 77
- [WEAPON,CRIT,STATUS] Pandero: Crit multiplier 2.5x -> 2.8x, status 15% -> 10%, damage 76 -> 72
- [WEAPON,CRIT,STATUS,RELOAD,FIRERATE] AkVasto: Damage 50 -> 58, status 5% -> 12%, crit 15% -> 16%, crit mult 1.5 -> 1.8x, reload 1.8s -> 2s, fire rate decreased
- [WEAPON,CRIT,STATUS] Lato Vandal: Status 5% -> 10%, crit 20% -> 26%, crit multiplier 2x -> 2.4x, damage 50 -> 46
- [WEAPON] Stubba / Fusilai: Stubba crit chance 21% -> 23%; Fusilai ammo pool reduced to 72
- [WEAPON,CRIT,STATUS] AkJagara: Status 20% -> 28%, crit chance 5% -> 6%
- [WEAPON,CRIT,STATUS,MULTISHOT] Talons: Status 10% -> 26%, crit 5% -> 22%, crit mult 1.5x -> 2x, multishot horizontal spread only, ammo 20 -> 12
- [WEAPON,CRIT,STATUS] Prisma Angstrum: Impact 175 -> 200, status 10% -> 26%, crit 10% -> 18%, crit mult 2x -> 2.2x, ammo 30 -> 18
- [WEAPON,CRIT,STATUS,RELOAD] Magnus: Damage 45 -> 76, status 20% -> 22%, crit 20% -> 22%, reload 2s -> 1.4s
- [WEAPON,CRIT,STATUS] Secura Dual Cestra: Faster fire rate ramp, status 7.5% -> 20%, crit 5% -> 16%, crit mult 1.5 -> 1.6x, ammo 210 -> 480, damage 30 -> 28
- [WEAPON,CRIT,STATUS,RELOAD] AkMagnus: Damage 45 -> 76, reload 3s -> 2.4s, status 25% -> 22%, crit 25% -> 22%, fire rate decreased
- [WEAPON,CRIT,STATUS] Spira Prime: Damage 47 -> 60, status 10% -> 14%, crit multiplier 2.5x -> 3x
- [WEAPON,STATUS] Dual Toxocyst: Damage 70 -> 75, status 35% -> 37%, headshot frenzy buff refreshable, frenzy duration 6s -> 3s
- [WEAPON,CRIT,STATUS] Vasto Prime: Status 20% -> 22%, crit chance 20% -> 22%, crit mult 2 -> 2.4x, damage 70 -> 66
- [WEAPON,CRIT,STATUS] Telos AkBolto: Status 12.5% -> 29%, crit 10% -> 13%, damage 50 -> 47
- [WEAPON,STATUS,ARCANE] Knell: Death Knell buff also adds +20% status chance
- [WEAPON,CRIT,STATUS] Dex Furis: Status 20% -> 28%, crit 10% -> 14%, ammo 400
- [WEAPON,CRIT,STATUS,MULTISHOT] Sancti Castanas: Damage 115 -> 300, status 15% -> 34%, crit 10% -> 23%, crit mult 1.5 -> 2x, radius 2m -> 3m, horizontal-only multishot spread, ammo 30 -> 18
- [WEAPON] Lato Prime: Damage 37 -> 48
- [WEAPON,CRIT,STATUS] Bronco / AkBronco: Damage 38 -> 40 per pellet, status 20% -> 22%, crit 2.5% -> 6%
- [WEAPON,CRIT,STATUS] Detron: Status 20% -> 32%, crit chance 2.5% -> 4%
- [WEAPON,CRIT,STATUS] Brakk: Status 15% -> 17%, crit chance 15% -> 17%
- [WEAPON,CRIT] Bronco Prime / AkBronco Prime: Crit chance 2.5% -> 6%
- [WEAPON,CRIT,STATUS,FIRERATE] Kohmak / Twin Kohmaks: Status 10% -> 23%, crit 5% -> 11%, damage 17 -> 15; Twin Kohmaks fire rate decreased
- [WEAPON,STATUS] Twin Rogga: Damage 40 -> 47 per pellet, status 15% -> 33%
- [WEAPON,CRIT,STATUS,FIRERATE] Mara Detron: Damage 30 -> 40 per pellet, status 20% -> 32%, crit 5% -> 8%, fire rate decreased
- [WEAPON,STATUS] Snipetron: Damage 175 -> 180, status 10% -> 12%
- [WEAPON,CRIT,STATUS,RELOAD] Rubico: Status 5% -> 12%, crit 25% -> 30%, reload 3s -> 2.4s, damage 200 -> 180
- [WEAPON,CRIT,STATUS] Snipetron Vandal: Status 15% -> 16%, crit chance 25% -> 28%
- [WEAPON] Vulkar Wraith / Lanka: Vulkar Wraith damage 250 -> 273; Lanka quick shot 150 -> 200
- [WEAPON,CRIT] Vectis Prime: Damage 325 -> 350, crit chance 25% -> 30%
- [WEAPON] Paris / Dread: Charge time 1s -> 0.5s
- [WEAPON,CRIT,STATUS] Cernos: Charged damage 200 -> 220, charge 1s -> 0.5s, status 10% -> 18%, crit chance 35% -> 36%
- [WEAPON,STATUS] Mutalist Cernos: Charge 1s -> 0.5s, status 45% -> 49%
- [WEAPON] Paris Prime: Charged damage 200 -> 260, charge 1s -> 0.5s
- [WEAPON,ELEMENTS] Daikyu: Physical split 20/60/20 -> 30% Impact/40% Puncture/30% Slash IPS, charge 1.75s -> 1s, damage 500 -> 460
- [WEAPON,STATUS,HEADSHOT,RELOAD] Cernos Prime: Charge 1s -> 0.5s, status 10% -> 30%, reload 1s -> 0.65s, innate +50% headshot damage
- [ARCANE,HEADSHOT] Arcane Consequence / Deflection / Healing / Ice / Warmth / Nullifier: Consequence: headshots improve Bullet Jumping; Deflection/Healing/Ice/Warmth/Nullifier base value now 20% (multiply by 4 for max)
- [ARCANE,RELOAD,FIRERATE,CRIT] Arcane Momentum / Acceleration / Agility / Awakening / Fury / Precision / Rage / Strike / Velocity: Momentum now affects reload 10% base chance; Acceleration 15% at 5% chance; Agility 10% at 3%; Awakening damage 15% -> 25%; Fury 30% at 10%; Precision 30% at 20%; Rage 30%; Strike 10%; Velocity 20% at 15%
- [ARCANE,ARMOR] Arcane Guardian / Ultimatum / Phantasm / Resistance: Guardian and Ultimatum armor now additive instead of multiplicative, base 150 (Ultimatum 5s); Phantasm base effect 5% -> 10%, chance 4% -> 8%; Resistance now covers Toxin damage at 20%
- [SCALING,FACTION] The Index: Enemy levels scale half as fast
- [FACTION,ARMOR,HEALTH] Teralyst: Reduced base armor and Synovia weak point health a bit, ability damage reduced (no numbers)
- [BUGFIX,WEAPON] Granmu Prism / Hall of Mirrors: Fixed Operator Granmu Prism dealing more damage for Clients; weapons not giving elemental mod damage to Hall of Mirrors clones
- [BUGFIX,RELOAD] Javlok / Corinth reload: Fixed Javlok alt fire not cancelling reload with empty clip; Corinth reloading only one shell when spamming alt fire

**2018-02-10, Hotfix 22.12.1**

- [COMPANION,WEAPON] Dargyn: Weapon damage and projectile speed increased when piloted (no numbers)

**2018-02-12, Hotfix 22.12.3**

- [WEAPON,CRIT] Zhuge: Crit chance set to intended 20%
- [BUGFIX,ARCANE,COMBO] Arcane Arachne / Ash clones combo: Fixed Arachne damage increase not resetting when shooting ground; Clients not gaining combo from Ash's Bladestorm clones

**2018-02-13, Hotfix 22.12.4**

- [ABILITY,MELEE] Chroma Vex Armor: Vex Armor damage buff now works on melee damage

**2018-02-15, Update 22.13**

- [BUGFIX] Zaw damage preview: Fixed Zaw damage preview stats not calculating properly

**2018-02-15, Hotfix 22.13.1**

- **R** [BUGFIX,STATUS,FORMULA] Projectile weapon status chance: Fixed numerous projectile weapons (Detron, Drakgoon, Cernos Prime etc) having incorrect status chance calculations

**2018-02-16, Hotfix 22.13.2**

- [BUGFIX,ABILITY,ELEMENTS] Ember Fire Blast: Fixed Fire Blast not adding heat damage for Clients shooting through the ring

**2018-02-21, Hotfix 22.13.3**

- **R** [BEAM,FORMULA,FIRERATE] Beam weapons rework: Beams return to hitscan with perfect accuracy; damage ramps 10% -> 100% over 0.8s of firing, decays to 10% over 1s after stopping; consume 0.5 ammo per trace (not flamethrowers)
- [WEAPON,BEAM,STATUS,CRIT] Flux Rifle: Beam: 22 damage 22% Puncture 78% Slash, fire rate 12, status 24%, crit 10%, 0.5m punch through, 0.5 ammo per trace
- [WEAPON,BEAM,ELEMENTS] Ignis / Ignis Wraith: Ignis: 33 Heat, fire rate 8, status 27%, crit 11%, mag 150/750; Wraith: 35 Heat, status 29%, crit 17%, crit mult 2.5x, mag 200/800; beam 0.15m expanding to 3m, flame stopped by geometry
- [WEAPON,BEAM,CRIT,STATUS] Quanta / Quanta Vandal: Quanta: 20 Electricity, FR 12, status 16%, crit 16%, 2.2x, alt explosion 600 in 6m; Vandal: 26 Elec, status 30%, crit 22%, 2.4x, reload 1.8s
- [WEAPON,BEAM,CRIT,STATUS] Glaxion: 26 Freeze, fire rate 12, status 34%, crit 8%, reload 2.2s, mag 80/720, 0.5 ammo per trace
- [WEAPON,BEAM,CRIT,STATUS] Convectrix / Panthera alt fire: Convectrix: 24 Physical, FR 12, status 24%, crit 18%, 2.2x; Panthera alt: 100 Physical, fire rate 2, 4 ammo per hit
- [WEAPON,BEAM,CRIT,STATUS,HEADSHOT] Synapse: 18 Corrosive, FR 12, status 13%, crit 39%, crit mult 2.7x, +20% headshot damage
- [WEAPON,BEAM,CRIT,STATUS] Amprex: 24 Electricity, FR 12, status 22%, crit 32%, crit mult 2.2x, mag 100/700
- [WEAPON,BEAM,CRIT,STATUS] Phage / Gammacor / Synoid Gammacor: Phage: 30 Viral, status 31%, crit 19%; Gammacor: 16 Magnetic, status 20%, crit 8%, 1.8x; Synoid Gammacor: 20 Magnetic, status 28%, crit 20%
- [WEAPON,BEAM,CRIT,STATUS] Atomos / Nukor / Embolist: Atomos: FR 8, 29 Fire, status 21%, crit 15%, 1.7x; Nukor: FR 10, 22 Radiation, status 29%, crit 3%; Embolist: MR9, FR 8, 35 Toxin, status 41%, crit 3%
- [WEAPON,BEAM,ELEMENTS,STATUS] Spectra / Cycron: Spectra: 18 Physical 42% Puncture 58% Slash, status 22%, crit 14%, 0.5m punch through; Cycron: 23 (25% Puncture/25% Slash/50% Radiation), status 30%, crit 12%, 1.8x, 1m punch through
- **R** [STATUS,BEAM,FORMULA] Beam status: Beams can now status more than once per second like other weapons; Arsenal shows STATUS instead of STATUS/SEC
- [WEAPON,FIRERATE,MULTISHOT] Zenith alt fire / Talons / Castanas: Zenith alt-fire fire rate increased (no numbers); Talons and Castanas multishot projectiles spread more uniformly
- [ABILITY,CRIT,STATUS] Zephyr Tornado: Crit chance, crit multiplier and status chance now all apply to enemies inside Tornado
- [COMPANION,CRIT] Adarza / Smeeta Kavat: Cat's Eye crit buff and Smeeta Charm crit/energy buffs no longer apply to Operators (reverts earlier operator sharing)
- [MOD,STATUS] Entropy Burst: Description changed to Base Status Chance instead of Status Chance

**2018-02-22, Hotfix 22.13.4**

- **R** [BEAM,FORMULA] Beam damage ramp: Beam damage ramp-up time increased 0.8s -> 1s; fixed ramp not happening per target
- [WEAPON,BEAM,BUGFIX] Panthera alt fire / Convectrix: Panthera alt fire ammo per hit 4 -> 1; Convectrix alt fire now uses shotgun shells like primary
- [BUGFIX,ARCANE,ABILITY] Arcanes on exalted abilities: Fixed Arcanes working inconsistently on exalted abilities and weapon abilities (Exalted Blade, Razorwing)

**2018-03-01, Update 22.14**

- [ARCANE,SCALING] Arcane system overhaul: Arcanes can only be installed on Warframe, Operator, Amp or Zaw with 2 slots each; upgraded arcanes now tradeable; no stat numbers given
- **R** [BEAM,FORMULA,MULTISHOT] Beam damage ramp: Ramp-up now 0.6s, 0.8s delay after leaving target then decay over 2s; ramp starts at 20% instead of 10%; multishot applies more consistently; range mods no longer extend Amprex chain distance
- [WEAPON,BEAM] Amprex / Synapse: Amprex damage 24 -> 22; Synapse damage 18 -> 20
- [BUGFIX,BEAM] Beam vs ragdolled enemies: Fixed beams unable to damage ragdolled enemies under crowd control abilities
- [BUGFIX,ABILITY,BEAM,MOD] Mesa Ballistic Battery with beams: Damage bonus now applies to only one damage hit and is unaffected by beam ramp-up (full damage)
- [BUGFIX,STATUS,DOT] Ash Shuriken Slash: Fixed Shuriken applying numerous Slash statuses to every grouped enemy, even those not hit
- [WEAPON,RELOAD] Hema: Needs minimum 3 Health to reload; fixes to ammo-max reduction mods affecting Hema pool causing incomplete reloads

**2018-03-02, Hotfix 22.14.2**

- [BUGFIX,BEAM] Beam low FPS / clients: Fixed beams not doing damage at ~10 FPS or lower; fixed beams unable to damage CC-affected enemies for Clients

**2018-03-07, Update 22.15**

- **R** [BEAM,STATUS,FORMULA] Beam status per tick: Beams now have status chance per damage tick (based on fire rate) rather than once per second, so Arsenal status can exceed 100%
- [BUGFIX,BEAM,ABILITY] Beams vs Nullifier / Helios: Fixed beams not damaging Nullifier drones; Helios Detect Vulnerability multiplier not applying to enemies in mounted guns or Jesters on Kuva Guardians

**2018-03-08, Hotfix 22.15.1**

- [ARCANE] Magus Replenish / Arcane Acceleration: Replenish healing now instant; fixed Arcane Acceleration applying to all primaries instead of only Rifles

**2018-03-15, Update 22.16**

- [WEAPON,STATUS] Boltor Prime: Status chance 32% -> 34%
- [BUGFIX,HEADSHOT] Eidolon Synovia hitboxes: Improved Synovia hitbox sizes; fixed slightly reduced damage to Synovias from obscured hitboxes
- [BUGFIX,ABILITY] Gara Shattered Lash / Devour: Fixed Cold/slow effects cutting Shattered Lash sweep short; Ancient Healer aura reducing Inaros Devour consume rate

**2018-03-16, Hotfix 22.16.1**

- [BUGFIX,ABILITY] Void Strike buff: Fixed fresh Void Strike buffs not applying properly after Warframe death

**2018-03-20, Hotfix 22.16.4**

- [ARCANE,MELEE,COMBO,STATUS,AOE] Exodia Force: Melee combo multiplier now applies to radial blast (and scales from modded damage); status 5/10/15/20% -> 5/20/35/50%; damage 80/100/120/150% -> 50/100/150/200%; radius 5/6/7/8m -> 3/4/5/6m
- [BUGFIX,WEAPON] Zenith alt fire: Fixed Zenith alt fire not shooting through all objects that allow punch through

**2018-03-28, Update 22.17**

- [FACTION,HEALTH,ELEMENTS] Kuva Guardian: Base health 300 -> 400; health type now Grineer standard (weaker to Heat and Viral, more resistant to Gas); Twin Rogga fire rate slightly up

**2018-04-11, Hotfix 22.17.3**

- [ABILITY,MOD] Nezha Blazing Chakram: Base damage set to 250; Ability Strength now affects damage as well as health restore; Reaping Chakram augment doubles damage/healing per enemy hit
- [ABILITY,CRIT,HEADSHOT,AOE] Ivara Concentrated Arrow: Single arrow: headshots +50% crit chance and 7m explosion, removes punch through
- [BUGFIX,ABILITY] Wukong Iron Staff: Fixed Iron Staff not growing/buffing properly for Clients during melee combos

**2018-04-13, Hotfix 22.17.4**

- [FACTION] Eidolon ragdoll: Removed ragdoll from Eidolon variants

**2018-04-20, Update 22.18**

- [ABILITY,ARMOR,WEAPON,STATUS] Khora / Hystrix: Khora passive: more armor per pet in range; Hystrix guaranteed elemental status each hit in addition to normal status chance; Onslaught clears buffs/combo each zone

**2018-04-25, Hotfix 22.18.7**

- [SCALING,FACTION] Onslaught elite scaling: Removed additional damage multiplier for higher level Specimens in Elite Onslaught

**2018-04-28, Hotfix 22.18.8**

- [ABILITY,COMBO,AOE] Khora Whipclaw / Venari: Whipclaw uses and benefits from melee combo counter; enemies in Strangledome take half of Whipclaw damage when one is hit; Venari deals Slash instead of Impact; Ability Strength now affects Venari

**2018-05-02, Update 22.19**

- [HEADSHOT,MELEE] Melee head kills: Melee head kills now count as headshots
- [BUGFIX,ARCANE,MOD,MELEE] Exodia Contagion / Epidemic: Fixed Contagion with Covert Lethality applying +100 to projectile damage multiplier instead of base projectile damage; Epidemic slam wave counting as finisher damage instead of explosion damage
- [BUGFIX,ABILITY,CRIT] Void Stalker / Iron Vault / Reaping Chakram: Fixed Naramon Void Stalker crit buff applying to non-melee weapons; Power Throw thrown weapons scaling with Iron Vault range; Reaping Chakram doubling not working for Clients

**2018-05-17, Update 22.20**

- [ABILITY,STATUS,DOT,ELEMENTS] Saryn Spores: Status chance 10% -> 50% (scales with Ability Strength); recast detonates all spores for 2x damage based on spore count; Corrosive spores spread on death
- [ABILITY,ELEMENTS] Saryn Molt / Toxic Lash / Miasma: Molt absorbs damage first 3s then explodes with Toxin; Toxic Lash adds Toxin damage doubled on melee; Miasma Viral damage with guaranteed Viral proc per tick and 2x damage vs Spores targets
- [ABILITY,ARMOR] Saryn armor: Saryn armor 175 -> 225, Saryn Prime 225 -> 300 at rank 30
- [COMPANION,STATUS] Wyrm Negate: Sentinel prevents status effects on owner once every 5 seconds at max rank
- [COMPANION,WEAPON] Dargyn: Mounted Dargyn projectile damage 250 -> 450, clip 50 -> 75
- [FACTION,AOE,HEALTH] Bombard / Napalm: Bombard explosion radius 6m -> 4m, Tusk Bombard health 350 -> 300; Napalm explosion radius 10m -> 4m and fire FX now deal minor Heat damage with Heat proc
- [ABILITY,AOE,MOD] Khora Whipclaw: Range mods now affect Whipclaw AoE radius (capped)
- [ARCANE,COMBO,MELEE] Exodia Contagion: Infested grenade 30m damage multiplier now includes combo multiplier
- [BUGFIX,ABILITY,BEAM,STATUS] Parasitic Link / Beams in Stasis / Knell / Exodia Force: Fixed Parasitic Link damage stacking indefinitely on Hall of Mirrors clones; beams not damaging in Limbo Stasis; Panthera punch through; Knell multiple procs on Client; elemental status mods wrongly applying to Exodia Force

**2018-05-24, Hotfix 22.20.5**

- [ABILITY,DOT,STATUS] Saryn Spores: Recast adds new Spores at 20% less DPS for 50% energy instead of detonating; spread base range 16m; no spread from tick deaths; growth now 2 dmg per infected enemy up to 10 enemies; DPS decays 20% then 10%/s when none remain

**2018-05-30, Hotfix 22.20.7**

- [ABILITY] Saryn Miasma: Damage tick decreased to 300; fixed Spore damage decay discrepancies in Nullifier bubble

**2018-06-05, Hotfix 22.20.8**

- **R** [ABILITY,FORMULA] Damage link abilities: Trinity, Nidus and Nekros damage links no longer transmit self-damage (damage reduction kept)
- [ABILITY] Nova Antimatter Drop: Max health halved and absorbed damage doubled to fix Host/Client charge-rate mismatch
- [BUGFIX,ELEMENTS,MOD] Archwing elemental mods: Fixed Archwing elemental mods not combining correctly (Blast, Corrosive etc.); Infested Charger Specters dealing no damage

**2018-06-07, Hotfix 22.20.9**

- [ABILITY] Nova Antimatter Drop: UI now shows base projectile damage modified by Power Strength and fixed 8x multiplier; no gameplay change

**2018-06-15, Update 23.0**

- [ABILITY,ARMOR,COMPANION] Exalted weapons / Excalibur Prime / Titania Diwata: Exalted weapons now separately moddable; Excalibur Prime armor 250 -> 300; Diwata damage 200, crit 20%, crit mult 2x; Battalyst and Conculyst health 1300 -> 1150
- [WEAPON,MOD] Zenith disc / Punch Through: Punch Through mods no longer affect Zenith alt-fire deployable disc
- [BUGFIX,ABILITY,MELEE] Hall of Mirrors melee stealth: Fixed Hall of Mirrors clones applying melee stealth bonus 100% of the time

**2018-06-15, Hotfix 23.0.2**

- [BUGFIX,COMBO] Sniper/Power Spike combo decay: Fixed sniper combo and Naramon Power Spike resetting to zero instead of decaying (regression from 23.0)

**2018-06-19, Hotfix 23.0.3**

- [BUGFIX] Tracing damage after ragdoll: Fixed enemies not taking damage from bullets and tracing sources after rising from ragdoll; Umbra no longer triggers Operator Virtuous Fury

**2018-06-20, Hotfix 23.0.4**

- [BUGFIX,ARCANE] Operator Virtuos arcanes: Specters and Umbra can no longer trigger Operator Virtuos arcanes; fixed on-damage arcanes not triggering
- [BUGFIX,WEAPON] Pyrana Prime / Void Shockplate: Fixed Pyrana Prime ethereal buff becoming permanent via Operator transfer; Void Shockplate doing no damage

**2018-06-27, Hotfix 23.0.6**

- [ABILITY,CRIT,STATUS] New Warframe augments: Nidus 60% extra Mutation stack chance; Harrow allies take 40% less damage while channeling Thurible; Ivara Dashwire gives allies 100% crit damage and Cloak Arrow 100% chance to block status

**2018-06-28, Hotfix 23.0.7**

- [BUGFIX,ABILITY,CRIT] Ivara Empowered Quiver: Fixed Energy Conversion not increasing Empowered Quiver crit damage; cloak causing status procs from AoE

**2018-07-24, Hotfix 23.1.2**

- [BUGFIX,MOD,CRIT] Negative crit Rivens: Fixed negative crit multiplier Rivens leading to increased critical chance

**2018-08-02, Update 23.2**

- [BUGFIX,MOD,ELEMENTS] Vicious Frost on Orvius: Fixed Vicious Frost on Orvius reducing Cold damage instead of increasing it

**2018-08-09, Update 23.3**

- [ABILITY,STATUS] Vauban passive / Tesla: Vauban passive now deals 25% extra damage to incapacitated enemies; Tesla can be held to charge for more damage and status chance

**2018-08-16, Update 23.4**

- [WEAPON,BEAM] Operator Amps: Raplak: damage 1000 -> 3000, crit 30 -> 38%, crit mult 2.2 -> 2.6x, fire rate 5.42 -> 2; Granmu: radial 1000 -> 1400, direct 1200 -> 1000, 2m punch through; Mote and Klebrik converted to new beam behaviour with slight damage boost

**2018-08-17, Hotfix 23.4.2**

- [WEAPON,CRIT,STATUS,AOE] Phahd Scaffold: Fixed unintended boost; stats now 3000 impact, 3100 radial in 5m with no falloff and knockdown, status 12%, crit 34%, crit mult 2.6x

**2018-08-24, Update 23.5**

- [ABILITY,ELEMENTS,STATUS] Revenant Danse Macabre: Damage adapts: Corrosive vs armor, Magnetic vs shields, Gas vs infested flesh; base 20% status chance boosted by holding fire
- [ABILITY] Equinox / Chroma / Nyx: Equinox Night Form gives damage reduction and Day Form a damage buff; Chroma energy color no longer affects damage; fixed Nyx special dealing more damage up close

**2018-08-30, Update 23.6**

- [ABILITY] Revenant Enthrall: Enthrall cap 4 -> 7 enemies
- [BUGFIX,MULTISHOT] Capture targets vs multishot: Fixed capture targets dying instead of being incapacitated by high-multishot blasts

**2018-08-31, Hotfix 23.6.2**

- [WEAPON,ELEMENTS,FIRERATE] Zylok: Puncture 16.8, Slash 78.4, Impact 4.8; fire rate decreased and recoil increased

**2018-09-06, Update 23.7**

- [ABILITY,MOD] Khora Accumulating Whipclaw / Gara Mending Splinters: Whipclaw augment: hitting 3 enemies gives stacking +35% damage bonus decaying after 10s; Splinter Storm augment heals 3 HP/s per target

**2018-09-06, Hotfix 23.7.1**

- [BUGFIX,ABILITY] Wukong Enveloping Cloud: Fixed augment duration scaling off Power Range instead of Duration

**2018-09-12, Update 23.8**

- [ABILITY,HEALTH,SHIELDS] Nezha base stats: Max rank health 225 -> 375, shields 225 -> 150
- [ABILITY,FORMULA] Nezha Blazing Chakram: Marks enemies for moddable duration greatly increasing damage taken from all sources; charged throw added; killing marked enemies spawns healing orbs
- [ABILITY,HEALTH] Nezha Warding Halo: Now blocks 90% of damage instead of 100% (still blocks status); invulnerability begins at cast; AoE heat proc when halo breaks
- [ABILITY] Revenant Enthrall / Reave: Thralls provide CC in life and damage in death; pillars explode radially if hit by Danse Macabre; Reave grants full damage immunity
- [MOD,ARMOR] Health Conversion: Now removes stacks only on Health damage, not shield damage
- [BUGFIX,MOD] Mesa Regulators mods / Exodia on exalted melee: Removed equipping Hydraulic Crosshairs and Sharpened Bullets on Regulators; Exodia arcanes no longer trigger on exalted melee (still work on Zaws)

**2018-09-19, Hotfix 23.8.2**

- [BUGFIX,ABILITY,CRIT] Nezha Blazing Chakram: Fixed crit multiplier of 0 and being blocked by Mass Vitrify or Fire Blast

**2018-09-25, Update 23.9**

- [BUGFIX,ARCANE,ABILITY,CRIT] Arca Scisco / Peacemaker: Fixed Peacemaker refreshing Arca Scisco buff without increasing crit chance; removed Razorwing collision damage

**2018-09-27, Hotfix 23.9.1**

- [WEAPON,COMBO] Gram Prime: Removed unintended melee combo counter cap of 180

**2018-10-12, Update 23.10**

- [MOD,HEADSHOT] Arbitration mods: Cautious Shot -90% self damage and -15% total damage; Vigorous Swap +165% damage 3s on equip; Adaptation +10% resistance per damage type stacking to 90%; Power Donation -30% strength self, +30% allies
- [COMPANION] Shade Ambush: When Ghost invisibility breaks, owner gets 120% damage for 3s
- [ABILITY,ELEMENTS] Saryn Miasma / Spores: Miasma vs Spores multiplier finally works: raised 2x -> 4x; Miasma base damage halved; Spores DPS growth cap 10 -> 7
- [ABILITY,STATUS] Revenant Reave: Reave now sheds status effects on cast and applies them to targets hit
- [WEAPON] Phantasma / Staticor / Klebrik Scaffold: Phantasma alt fire now 5 homing projectiles with damage scaling by charge time; Staticor charged AoE 2m -> 8m, not affected by charge; Klebrik resets Sentient resistance
- [STATUS] Radiation status: Players with active Radiation status can no longer trigger Radiation on other players
- [WEAPON,COMBO,MELEE] Gram Prime combo multiplier: Combo counter values corrected to match other melee weapons (except Venka Prime)
- [BUGFIX,WEAPON,ABILITY,AOE] Lenz / Arca Plasmor / Void Strike: Fixed damaging allies when Hall of Mirrors expires before Lenz explodes; wave projectiles bouncing off hit-proxy shields; Void Strike not boosting Flame Blast; Titania Archwing stacking Zaw speed debuffs

**2018-10-12, Hotfix 23.10.2**

- [WEAPON,COMBO,MELEE] Venka Prime: Restored Venka Prime 0.75 melee combo multiplier

**2018-10-15, Hotfix 23.10.3**

- [BUGFIX,MOD,ABILITY] Power Donation / Arca Plasmor: Fixed Power Donation allowing below 0% Power Strength; Arca Plasmor projectiles bouncing off walls instead of exploding

**2018-10-18, Hotfix 23.10.5**

- [BUGFIX,ABILITY] Mesa Shatter Shield / Chroma Elemental Ward: Fixed not damaging certain enemies

**2018-10-18, Hotfix 23.10.6**

- [BUGFIX,HEADSHOT] Juggernaut weakpoints: Fixed Juggernaut weak points not opening

**2018-10-24, Hotfix 23.10.7**

- [BUGFIX,BEAM,HEADSHOT,MOD] Large beams vs weak points / Ambush: Fixed larger beam weapons (Opticor) unable to hit weak points like Vay Hek; Ambush description clarified extra damage applies to weapons

**2018-11-08, Update 24.0**

- [MOD,CRIT,COMPANION] Mecha / Tek / Synth mods: Mecha Empowered: more damage vs marked enemy; Tek Collateral: more crit damage in marked zone; Synth Charge: bonus damage on last magazine shot; Tek Gravity: slams pull enemies (no numbers)
- [WEAPON,FIRERATE,CRIT,STATUS] Kitgun grips and loaders: Grips trade fire rate, range and damage (Gibber max fire rate min damage, Haymaker min fire rate max damage); loaders trade crit and status chance and ammo/reload
- [ARCANE,HEADSHOT] Pax Arcanes: Pax Bolt: headshots boost Power Efficiency/Strength; Pax Charge: battery bolts replace magazine; Pax Seeker: headshots spawn seeking projectiles
- [MOD,STATUS,ELEMENTS] Archwing and Beast elemental mods: New Archwing melee/gun and Beast mods give elemental plus status chance (Cryo Coating, Ion Infusion, Infectious Injection, Charged Bullets, Hypothermic Shell, Contamination Casing, Shock Collar, Flame Gland, Frost Jaw, Venom Teeth; no numbers)
- [MOD,ELEMENTS,AOE] K-Drive mods: Trail Blazer Heat trail, Kinetic Friction Electric damage, Thrash Landing Blast damage as percent of trick score, Slay Board damage
- **R** [WEAPON,CRIT,STATUS] Riven dispositions: Riven Dispositions tweaked across the board (except melee); Sentinel weapon Rivens removed from generation
- [ABILITY,STATUS,ARMOR] Garuda: New Warframe: damage rises as she nears death; Dread Mirror captures damage and releases as explosive projectile; Nagantaka bolts cause bleeding and headshots increase reload speed
- [WEAPON,FALLOFF,BUGFIX] Arca Plasmor / Shwaak Prism falloff: Fixed 23.10 bug that removed their damage falloff (10m-20m); falloff restored
- [BUGFIX,WEAPON,ABILITY] Harpak Conclave / Rolling Guard / Spore swarms: Fixed Harpak displaying/doing more damage in Conclave; Rolling Guard not protecting from self-inflicted Lenz status; Swarm Mutalist spore swarms buffing non-Infested agents

**2018-11-08, Hotfix 24.0.1**

- [MOD] Synth Charge: No longer applies to pistols with magazine under 5 (Knell etc)

**2018-11-09, Hotfix 24.0.2**

- [WEAPON,CRIT,STATUS] Tombfinger Chamber: Base crit and status chance 27% -> 24%, damage 80 -> 84
- [BUGFIX,WEAPON] Pulse Spear / Smeeta crit: Fixed Clients unable to damage with Pulse Spears and Smeeta crit buff preventing fish catching; conservation animals now invulnerable when tranqed

**2018-11-12, Hotfix 24.0.4**

- [FACTION,AOE] Terra Corpus enemies: Terra damage lowered: Plasmor Crewman 30 -> 25; Raptor SX 30 -> 25 and area 75 -> 40; Embattor mine 150 -> 75; Sniper Crewman 60 -> 45; Overtaker 120 -> 60 and area 50 -> 25; Jailer area 50 -> 20
- [MOD,WEAPON] Tranq Rifle: Next-shot damage bonuses from mods or other sources no longer apply to Tranq Rifle (also stops Volt passive killing animals)

**2018-11-13, Hotfix 24.0.6**

- [BUGFIX,MOD,AOE] Ogris Nightwatch Napalm: Fixed Nightwatch Napalm only damaging in the 4.5% explosion area instead of intended 90% at max rank

**2018-11-15, Hotfix 24.0.7**

- [BUGFIX,WEAPON,MOD,ARCANE] Kitgun and Zaw negative damage modifiers: Fixed Kitguns not applying negative damage modifiers for projectile chambers and Zaws not applying them to Exodia Contagion projectiles

**2018-11-21, Hotfix 24.0.9**

- [FACTION,EXIMUS,SCALING] Elite Terra Corpus: New level 30+ Elite Terra enemies with higher health/shields and harder hits (no numbers)

**2018-11-21, Hotfix 24.0.10**

- [BUGFIX,MOD,DOT,COMPANION] Mecha Mods DoT transfer: Fixed Mecha mods not transferring damage-over-time status effects to other enemies, so they dealt no damage

**2018-11-22, Update 24.1**

- [ARCANE,ELEMENTS,BUGFIX] Pax Seeker: Projectile changed from 100% Impact to 50% Puncture/50% Slash; fixes it counting damage mods twice
- [BUGFIX,COMPANION,MOD] Mecha Overdrive: Fixed Mecha Overdrive not showing Status Chance in Arsenal UI for Kubrows

**2018-11-23, Hotfix 24.1.1.1**

- [BUGFIX,ARCANE] Arcane Victory: Fixed Arcane Victory not triggering with a primary weapon

**2018-11-29, Hotfix 24.1.2**

- [MOD,ABILITY] Seeking Talons: Total charge time reduced by 33%

**2018-12-18, Update 24.2**

- [MOD,WEAPON] New Archwing mods: Added Arch-Gun mods: Ammo Chain +100% ammo; Deadly Efficiency 120% dmg on reload from empty; Sabot Rounds +60% dmg; Critical Focus 60% crit chance/dmg aiming; Marked Target 120% status aiming
- [MOD] Helminth Strain mods: Added Strain Fever (+30% Charger dmg per Cyst), Strain Eruption (4% current health Corrosive on maggot death), Strain Infection (+20% melee crit dmg per Cyst)
- [ARCANE,ELEMENTS] Virtuos Amp arcanes: New Amp arcanes converting 25/50/75/100% Void damage to Viral (Trojan), Electricity (Surge), Puncture (Spike), Heat (Forge)
- [ARCANE,STATUS,DOT] Magus Operator arcanes: New: Overload (Electricity burst 15-60% max health), Lockdown (15-60% health Puncture), Destruct (-12-50% Puncture resistance), Melt (+5-20% Heat dmg, stacks to 5x), Accelerant (-12-50% Heat resistance), Firewall (12.5% DR per particle)
- [WEAPON] Imperator: Damage 40 -> 50, crit chance 10% -> 24%, status 5% -> 12%, magazine 250 -> 200, ammo 400, reload 2s (Atmosphere Arch-Gun)
- [WEAPON,CRIT,FALLOFF] Corvas: Damage 35 -> 40, crit 15% -> 40%, crit dmg 2x -> 2.6x, status 10% -> 14%, ammo 50, falloff 100-350 -> 60-120m, reload 2s
- [WEAPON,CRIT] Dual Decurion: Damage 60 -> 110, crit 25% -> 28%, crit dmg 2x -> 2.2x, status 10% -> 14%, ammo 256, reload 1.4s
- [WEAPON,CRIT] Fluctus: Damage 200 -> 250, crit 15% -> 22%, status 10% -> 16%, ammo 80, reload 2s
- [WEAPON,CRIT] Phaedra: Damage 45 -> 56, crit 10% -> 14%, status 25% -> 30%, magazine 250 -> 240, ammo 480, reload 2s
- [WEAPON,CRIT] Cyngas: Damage 200 -> 120, crit 5% -> 20%, crit dmg 2x -> 2.2x, ammo 240, reload 1.2s
- [WEAPON] Grattler: Damage 275 -> 310, magazine 60 -> 30, ammo 90, reload 2s
- [WEAPON,CRIT] Velocitus: Damage 1800 -> 1200, crit 25% -> 30%, magazine 100 -> 10, ammo 30, reload 2s
- [WEAPON,CRIT,FIRERATE] Imperator Vandal: Damage 40 -> 50, crit 10% -> 28%, crit dmg 2x -> 2.4x, status 5% -> 12%, ammo 600, reload 2s; fire rate ramp now 25 base ramping from 13.33 (functionally same)
- [ABILITY,ARMOR,SHIELDS] Nyx Mind Control / Psychic Bolts: Mind Control has 4s wind-up where incoming damage raises target output; Psychic Bolts no longer deals damage, instead disables armor and shields temporarily
- [ABILITY] Nyx Absorb / Tribute: Absorb damage type based on absorbed types; Tribute Thorns reflects 50% damage; Fullmoon 75% damage buff now applies to companions too
- [WEAPON,AOE,FIRERATE] Tonkor: Fire rate 2 -> 3.17, radial damage 325 -> 650, ammo 40 -> 30, explodes only after 6m, 50% damage falloff added, reload 2s -> 1.7s (via 24.2.2)
- [WEAPON] Staticor: Ammo 270 -> 288, charge time fixed at 1s regardless of clip size, charged shot gains self damage (removed in 24.2.4)
- **R** [DOT,MOD,WEAPON] Simulor series: Damage-over-time damage is now affected by damage mods
- [WEAPON,FIRERATE,CRIT] Simulor / Synoid Simulor: Simulor fire rate 2 -> 3, ammo 60 -> 72; Synoid Simulor fire rate 2.67 -> 3.33, ammo 75 -> 96, crit 5% -> 14%
- [WEAPON] Kitgun chambers: Splat Loader reload 1.9 -> 1.7s with Gaze; Killstream status 11% -> 13% with Catchmoon; Tombfinger AoE origin now at point of impact
- [MOD,WEAPON] Arch-Gun mods: Automatic Trigger 45% -> 60% fire rate, Dual Rounds 30% -> 60% multishot, Rubedo Lined Barrel 60% -> 100% damage, Parallax Scope 80% -> 100% crit chance, Hollowed Bullets 60% -> 80% crit damage
- [ARCANE] Arcane Arachne: Reworked: on wall latch for 2s grants 100% weapon damage for 20s
- [STATUS,FACTION] Venus Dropships: Now affected by Corrosive Projection, Magnetic, Heat and Electricity status effects

**2018-12-18, Hotfix 24.2.2**

- [WEAPON,RELOAD] Tonkor: Reload speed increased 2s -> 1.7s (missed from 24.2)

**2018-12-19, Hotfix 24.2.4**

- [WEAPON] Staticor: Self-damage removed from charged shot
- [WEAPON] Atmosphere Arch-Guns: Ammo pool doubled for all Arch-Guns in Atmosphere mode

**2018-12-20, Hotfix 24.2.5**

- [WEAPON] Grattler: Atmosphere ammo capacity 180 -> 210

**2018-12-20, Hotfix 24.2.6**

- [ARMOR,MOD] Profit-Taker / Shattering Impact: Profit-Taker made immune to armor reduction after Shattering Impact broke it

**2019-01-18, Hotfix 24.2.9**

- [ABILITY,AOE] Nyx Absorb: Explosion radius scales with absorbed damage (max 75m); converts part of absorbed damage into self damage buff after ending, capped at +400%

**2019-01-23, Hotfix 24.2.10**

- [MOD,WEAPON] Magnum Force: Damage at max rank +66% -> +165%
- [MOD,HEALTH] Physique: Aura health at max rank +18% -> +90%

**2019-01-29, Hotfix 24.2.11**

- [WEAPON,CRIT] Imperator Vandal: Archwing mode crit chance returned to 15% and status to 10%

**2019-02-27, Update 24.3**

- [WEAPON,ELEMENTS,AOE] Mutalist Quanta alt fire: Damage type Electricity -> Toxin, explosion range 6m -> 8m

**2019-03-08, Update 24.4**

- **R** [MELEE,SLAM,COMBO] Melee slam ranges: Ground slam ranges increased across all melee types (e.g. Glaive/Warfan/Dagger/Gunblade 5m, Hammer 9m, Dual Sword/Tonfa/Scythe/Heavy Blade/Fists 8m); melee rework allows combos to resume
- [ABILITY,COMBO] Baruuk Desert Wind: Melee combo damage multiplier now affects Desert Wind waves
- [ABILITY,STATUS] Revenant Enthrall: Enthrall pillar projectiles can enthrall enemies while damaging if cap has room
- [ARCANE] Magus Revert: Added 3s cooldown due to macro abuse combo with Lockdown for huge damage
- [STATUS,MOD] Orb Vallis Orbs: Immune to Corrosive Projection
- [MELEE,BUGFIX] Heavy Zaws: Fixed innate damage multiplier wrongly applied to base damage of abilities scaling off equipped melee (Atlas, Khora)
- [WEAPON,CRIT,BUGFIX] Redeemer / Redeemer Prime: Fixed charged attacks having no crit chance
- [WEAPON,FIRERATE,BEAM,BUGFIX] Opticor: Fixed not drawing new beam with high fire rate mods
- [ARCANE,BUGFIX] Quick Thinking: Fixed allowing multiple damage hits while knocked down

**2019-03-08, Hotfix 24.4.1**

- [ABILITY,SLAM,BUGFIX] Baruuk Desert Wind: Fixed slam attack not working; always pushes enemies away
- [WEAPON,ELEMENTS,BUGFIX] Sepfahn Zaws: Fixed Zaws dealing only Heat damage

**2019-03-08, Hotfix 24.4.2**

- [SHIELDS,ABILITY,BUGFIX] Hildryn Shield-gate on Eidolon Lures: Removed Hildryn Shield-gate mechanic applying to Eidolon Lures (3s invulnerability after shields broke)
- [ARMOR,BUGFIX] Exard Scaffold: Fixed not resetting damage resistances on Sentients

**2019-03-11, Hotfix 24.4.4**

- [WEAPON,CRIT,STATUS] Thunderdrum Loader + Catchmoon: Crit chance 13% -> 17%, status chance 35% -> 28%
- [MELEE,SHIELDS] Hildryn melee channeling: Hildryn can now spend Shields for melee channeling

**2019-03-14, Update 24.5**

- [ARCANE,BUGFIX] Arcane triggers from Exalted weapons: Reverted 24.4.0 change that broke Arcanes triggering from Exalted weapons (e.g. Arcane Velocity with Mesa Peacemaker)

**2019-03-19, Hotfix 24.5.3**

- [MOD,BUGFIX] Wild Frenzy: Fixed not refunding ammo after 2 kills in some cases

**2019-03-25, Hotfix 24.5.5**

- [ABILITY,DOT,BUGFIX] Hildryn Aegis Storm: Bosses/VIPs immune to suspension now still receive the damage-over-time
- [WEAPON,MOD,STATUS,CRIT] Secura Penta napalm: Napalm projectiles with Napalm Grenades mod now reflect Penta stats (higher status and crit chance)
- [ABILITY,BUGFIX] Valkyr Hysteria: Fixed accumulated damage not resetting on recast
- [ABILITY,ELEMENTS,BUGFIX] Atlas Rumblers: Explosion damage type corrected from Impact to Blast in stat display

**2019-03-26, Hotfix 24.5.6**

- [MOD,AOE] Napalm Grenades: Increased height of damage area
- [MOD,BUGFIX] Aviator: Fixed reduced airborne damage not always applying to Hildryn

**2019-03-28, Hotfix 24.5.7**

- [COMPANION] Pet Integrity and Loyalty: Low loyalty/integrity no longer penalize pets; now only a bonus on top of base health and damage
- [MOD] Wild Frenzy: Ammo refund now scales with rank
- [WEAPON,CRIT,STATUS] Nightwatch Powerclaw: Melee damage 75 -> 30, slash status chance 15% -> 5%, crit chance 30% -> 0
- [ARCANE,BUGFIX] Magus Lockdown: Bosses/VIPs no longer take the Puncture damage (tether still applies)

**2019-04-02, Hotfix 24.5.8**

- [BUGFIX,FACTION] Grineer Flameblade: Fixed melee swing dealing damage multiple times causing very high damage

**2019-04-04, Update 24.6**

- [ABILITY,BUGFIX] Saryn Miasma: Added damage multiplier stat display in preview
- [MELEE,STANCE] Whip and Sword slide attacks: Slide attacks now deal same damage with a Stance as without
- [WEAPON,MELEE] Tatsu: Kills add up to 5 charges that release seeking projectiles on slide attacks to stun
- [WEAPON,ELEMENTS,DOT] Tysis: Damage 79 Corrosive -> 9 Impact, 23 Puncture, 17 Slash and 81 Corrosive in 3 ticks of 27 over 2s
- [WEAPON,AOE] Ogris: Ammo 20 -> 30, AoE damage 600 -> 400 (reverted in 24.6.2)
- [WEAPON,MELEE,AOE] Wolf Sledge: Added 5m 200 explosion on recall, melee damage 115 -> 130, thrown damage 575 -> 650
- [WEAPON,HEADSHOT,RELOAD] Signature weapon bonuses: Tenora refills magazine 20% on alt fire headshot kill with Octavia; Pandero +20% reload; Volnus slam radial damage with Gara; Astilla +80 ammo; Phantasma 15 magazine with Revenant
- [ABILITY,MELEE,SLAM] Operator abilities / Baruuk: Operator kills grant affinity to Amp; Desert Wind slam pull restored via block/aim; ground-only abilities castable in air with slam
- [MOD,CRIT,BUGFIX] Critical Focus: Fixed not applying to charged shots (e.g. Velocitus)
- [ABILITY,BUGFIX] Dispatch Overdrive on Garuda Talons: Fixed not applying to Garuda Talons without breaking Arcanes
- [WEAPON,BUGFIX] Embedding projectiles (Tysis): Fixed Arsenal showing wrong damage amounts
- [STATUS,ELEMENTS,SCALING] Thermia Fracture burps: Burp effects: Radiation status burst, enemy damage boost (Rage), Eximus spawn, and enemy level increase

**2019-04-05, Hotfix 24.6.1**

- [MULTISHOT,MOD,BUGFIX] Simulor: Fixed Multishot mods potentially not working with Simulor

**2019-04-05, Hotfix 24.6.2**

- [WEAPON,AOE] Ogris: Reverts 24.6.0 change: ammo 20 -> 30 and AoE 600 -> 400 undone
- [HEALTH,EXIMUS] Tusk Thumper: Reinforcements only at half health or lower; weak point cover bug fixed

**2019-04-05, Hotfix 24.6.2.1**

- [SCALING,HEALTH] Coolant Raknoid: Level scaling fixed; now level 30

**2019-04-10, Update 24.7**

- [ARCANE,ABILITY,CRIT] Teeming Virulence / Dread Ward: Nidus Teeming Virulence: hitting 4 enemies grants 120% primary crit chance for 15s; Garuda Dread Ward grants 5s invulnerability on drain kill
- [HEALTH,ARMOR,BUGFIX] Tusk Thumper: Health class Cloned Flesh -> Hulking Armor; fixed excess damage overflowing to health bar; fixed DR not applying to all hit types
- [MELEE,BUGFIX] Melee bonuses on Sniper: Fixed rare cases of melee bonuses (damage, crit) applying to sniper weapons

**2019-04-22, Hotfix 24.7.3**

- [MELEE,SLAM,BUGFIX] Glaive dual wield slam: Fixed double melee slam when dual wielding with Glaive

**2019-04-24, Update 24.8**

- [SCALING] Arbitrations enemy scaling: Removed custom enemy level scaling in several Arbitration modes; scaling now mirrors normal endless missions

**2019-04-26, Hotfix 24.8.1**

- [MOD,BEAM,BUGFIX] Bursting Mass: Fixed Beam weapons and Gunblades not affecting the Bursting Mass damage on detonate

**2019-05-10, Hotfix 24.8.3**

- [MOD] Cautious Shot: Self-damage reduction 90% -> 99%
- [ELEMENTS,MOD,BUGFIX] Damage conversion mods: Fixed conversion mods sometimes converting to wrong damage type

**2019-05-22, Update 25.0**

- [MOD] Aero/Motus/Proton mod sets: New: Aero Agility +100% sniper reload while aim gliding; Motus Setup +100% crit/status 4s after landing; Proton Jet +120% crit/status on wall latch; Proton Snap +100% Toxin +50% status; set bonus 50% DR on wall latch
- [MOD] Amalgam mods: New: Javlok Magazine Warp +45% mag; True Steel (Ripkas) +75% crit chance; Body Count (Furax) +15s combo; Metal Auger (Argonak) +3% punch through, -6 armor; Target Acquired (Daiku) +75% headshot multiplier
- [WEAPON,AOE] Zenith: Alt fire ammo cost 5 -> 3; radar deployable ammo based
- [WEAPON,DOT] Tysis: Corrosive DoT now applies a single tick to targets punched through
- [WEAPON,RELOAD] Gun Spears: 33% of clip reloaded each second while spear is deployed
- [WEAPON,AOE] Javlok: Split 230 Impact/50 AoE -> 160 Impact/120 AoE, AoE radius 1.6m -> 2m, primary self damage and AoE falloff removed
- [WEAPON,STATUS] Ferrox: Added 100 Impact 3m AoE at primary end, tether status 33% -> 50%, pulse every 5s -> 2s (primary damage reverted to 350 in 25.0.4)
- [WEAPON,AOE] Scourge: Ammo 100 -> 200, alt-fire attractor radius 1.8 -> 2m, magazine 20 -> 40, primary AoE damage 30 -> 55
- [WEAPON,BUGFIX] Cryogenic Leak: Fixed conditions not applying their status effect
- [MELEE,SLAM,BUGFIX] Tipedo Prime: Fixed ground slam not knocking flying enemies out of the air

**2019-05-23, Hotfix 25.0.2**

- [WEAPON,FIRERATE,BUGFIX] Cyanex / Nagantaka: Burst mode fire rate display fixed (showed 0)

**2019-05-23, Hotfix 25.0.2.1**

- [ABILITY,BUGFIX] Nyx Absorb with Assimilate: Fixed Absorb being affected by teammate damage with Assimilate augment

**2019-05-24, Hotfix 25.0.3**

- [WEAPON,BUGFIX] Arca Plasmor / Fulmin / Catchmoon: Fixed projectiles dealing damage twice on hit when destroyed (bug from Jovian Concord)

**2019-05-28, Hotfix 25.0.4**

- [ABILITY] Wisp Sol Gate: Base damage 1000 -> 1500
- [WEAPON] Cyanex / Ferrox: Removed Cyanex self damage; Ferrox primary damage returned to 350
- [CRIT,FORMULA,BUGFIX] Negative crit multiplier Rivens: Negative crit multiplier now deals 0 damage to enemies with innate damage resistance (Amalgam Alkonost) like regular enemies
- [WEAPON,DOT,AOE,BUGFIX] Torid / Pox: Fixed not dealing radial damage-over-time when projectile lands on ground

**2019-05-29, Hotfix 25.0.6**

- [STATUS,ABILITY,BUGFIX] Nyx Pacify with Impact: Fixed Impact status and ragdoll breaking enemies out of Pacify early

**2019-05-30, Hotfix 25.0.7**

- **R** [EXIMUS,SCALING] Eximus level cap: Eximus enemies now capped at level 9999 like regular enemies
- **R** [SCALING,HEALTH,BUGFIX] Enemy health scaling: Fixed health scaling bug leaving enemies past a certain level with only 10 health; fixed display for >2 billion health+shields
- [MOD,MELEE,BUGFIX] Gale Kick: Fixed not affecting jump kick damage

**2019-05-31, Hotfix 25.0.8**

- [MOD,ARMOR,BUGFIX] Amalgam Argonak Metal Auger: Fixed not removing armor with dagger attacks

**2019-06-05, Update 25.1**

- [ABILITY,BUGFIX] Wisp Breach Surge / Sol Gate: Breach Surge guarantees a spark on killing blow; Sol Gate no longer damages Nullifier bubbles

**2019-06-12, Hotfix 25.1.2**

- [MOD,BUGFIX] Javlok Amalgam / Reflection: Fixed Javlok Amalgam mod and Reflection stacking multiplicatively in unexpected way

**2019-06-14, Hotfix 25.1.3**

- [MOD,BEAM,BUGFIX] Bursting Mass: Fixed Beam weapons and Gunblades not affecting Bursting Mass detonation damage

**2019-06-19, Update 25.2**

- [ABILITY,HEALTH,SHIELDS,ARMOR] Wukong rework: Health 100 -> 150 (max 300 -> 450), shield 125 -> 100 (max 375 -> 300); Primal Forces triples elemental damage 60s; Defy stores damage and releases it, grants armor buff; Primal Fury new combo with higher status chance, long range
- [ABILITY,MOD] Wukong Primal Rage: Cap 100% -> 150%, bonus per kill 10% -> 15%, drain scales with duration

**2019-06-25, Hotfix 25.2.3**

- [ABILITY,STATUS,BUGFIX] Saryn Toxic Lash: Fixed Client Saryn unable to apply status effect when Toxic Lash active

**2019-07-12, Hotfix 25.3.2**

- **R** [SCALING] Survival enemy count: Concurrent enemy count now increases with enemy level when staying in low-level missions until reaching cap
- [ABILITY,BUGFIX] Growing Power / Limbo Cataclysm: Fixed Growing Power buff not removing itself on Cataclysm, stacking Strength indefinitely
- [ARMOR,SHIELDS,BUGFIX,FACTION] Grineer Capture Targets: Fixed having non-regenerating shield instead of armor

**2019-07-16, Hotfix 25.3.3**

- [ARCANE,RELOAD,BEAM,BUGFIX] Smeeta instant reload buff: Fixed not applying to battery weapons; now instantly recharges beam weapons

**2019-07-24, Hotfix 25.4.1**

- [BUGFIX] Index score damage boost: Fixed scoring 30+ Index points at once giving huge damage boost
- [WEAPON,RELOAD,HEADSHOT,BUGFIX] Knell: Fixed forcing a reload when empty even on headshot
- [WEAPON,BUGFIX] Quatz: Fixed special reload damage and VFX not displaying with skin equipped

**2019-07-31, Update 25.5**

- [ABILITY,ARMOR,ELEMENTS,BUGFIX] Revenant Danse Macabre: Fixed armored enemies continuing to take Corrosive after armor gone (less damage vs flesh); fixed Corrosive damage to Infested

**2019-08-08, Update 25.6**

- [MOD,ABILITY] Warframe augment buffs: Many augments buffed: Hallowed Eruption always applies Radiation, Contagion Cloud works on DoT kills, Sonic Fracture armor reduction even if ragdoll fails, Piercing Navigator +3m punch through, Explosive Legerdemain more damage/status, Titanic Rumbler more damage (numbers not given)

**2019-08-14, Hotfix 25.6.3**

- [ABILITY,BUGFIX] Furious Javelin: Fixed not removing previous buff on recast

**2019-08-29, Update 25.7**

- **R** [WEAPON,CRIT,STATUS,FORMULA] Bows: Quick shots normalized to same crit/status as charged shots; Daikyu status 50% -> 46%, crit 20% -> 34%; bow internal stats reviewed after Paris dealing less damage than Arsenal values
- **R** [STATUS,FORMULA] Cold freeze and new status: Freezing enemies with Frost, Atlas or Gara abilities no longer blocks other status effects from being applied
- **R** [SCALING] Defense and Excavation: Enemy count scaling now follows current enemy level instead of base node
- [ABILITY,MOD] Titania Tribute: Tribute buffs standardized to 35m base range and 120s duration
- [MOD,ARMOR] Infested Impedance: Range 8m -> 16m; fixed not affecting some Infested enemies
- [STATUS,SHIELDS,FACTION] Raknoids: Kyta and Coolant Raknoids now resistant (not immune) to abilities; Slash Bleed and Toxin bypass Kyta shields; Hyena proxies fully affected by status
- [WEAPON,FIRERATE,BUGFIX] Cyanex: Fixed alt fire not being affected by fire rate mods
- [ABILITY,COMBO,BUGFIX] Ash Rising Storm: Fixed combo building much faster than intended via Relentless Combo and Gunblade
- [BUGFIX,MOD] Sniper zoom bonus: Fixed stacking zoom bonus beyond intended multiplier via melee+operator transfer
- [BUGFIX,FACTION] Terra Shockwave MOA: Fixed doing much more damage at high FPS
- [MOD,BUGFIX] Flash Accelerant: Fixed incorrect stat text (extra damage, not armor reduction)
- [WEAPON,MELEE,SLAM,BUGFIX] Tatsu: Fixed ground slam often failing to connect
- [ABILITY,BUGFIX] Mag Magnetize: Fixed sometimes not disarming with over 100% Magnetize on burst
- [WEAPON,BUGFIX] Cyanex heavy throw: Fixed canceling heavy throw animations when magazine empty

**2019-08-30, Hotfix 25.7.2**

- [WEAPON,MOD] Acceltra: Can now equip Rifle Ammo Mutation

**2019-09-03, Hotfix 25.7.3**

- [WEAPON,BUGFIX,FACTION] Amps vs Eidolons: Fixed certain Amps not applying multiple damage instances to Eidolons (Shwaak Prism punch through)

**2019-09-03, Hotfix 25.7.3.1**

- [ABILITY,BUGFIX] Gauss Kinetic Plating: Fixed not giving minimum damage protection when meter empty

**2019-09-05, Hotfix 25.7.4**

- [ABILITY,WEAPON,RELOAD,BUGFIX] Gauss Redline with Exergis: Fixed firing Exergis when Redline activated allowing continuous fire without reload

**2019-09-09, Hotfix 25.7.5**

- [MOD,OVERGUARD,SHIELDS] Augur set bonus: Set bonus keeps granting overshields up to the maximum
- [WEAPON,BUGFIX] Catchmoon / Arca Plasmor vs Ropalolyst Synovia: Fixed these weapons being unable to damage Ropalolyst Synovia

**2019-09-18, Hotfix 25.7.6**

- [ARCANE] New Arbitration arcanes: Primary Charger (+200% primary dmg 8s after melee kill, 20%), Blade Charger (+200% melee dmg after primary kill), Pistoleer (100% ammo efficiency on pistol headshot kill), Tanker (+1200 armor 16s)
- [MOD,COMPANION,ARMOR,MELEE] New Aura mods: Shepherd +180 companion armor/+300 health; Swift Momentum +30% charge attack speed, +6s combo time; Aerodynamic -24% airborne damage taken
- [WEAPON,FIRERATE,BUGFIX] Acceltra: Fixed unintended fire rate increase while jumping
- [ABILITY,BUGFIX] Khora Whipclaw: Fixed healing enemies when negative Puncture damage mods equipped; fixed client damage transfer in Strangledome
- [HEADSHOT,FACTION,BUGFIX] Eidolon weak points: Fixed Teralysts and other Eidolons taking more damage to weak points than intended

**2019-09-26, Hotfix 25.7.7**

- [ABILITY,MOD] Sentinel Vaporize: Base damage 600 now multiplied by mods on sentinel gun; gained punch through and hits multiple enemies
- [COMPANION,CRIT,BUGFIX] Hunter Synergy: Fixed crit chance boost not counted when rolling crits for pet

**2019-09-26, Hotfix 25.7.8**

- **R** [MOD,FORMULA] Airborne resistance mods: Airborne damage resistance from mods capped at 90%

**2019-10-01, Update 25.8**

- [ABILITY,SHIELDS] Gauss: Passive shield regen buff 80% -> 120%, battery charge from moving +25%, Mach Rush +33% charge; Kinetic Plating drain -33%
- [ABILITY,ELEMENTS,ARMOR] Gauss Thermal Sunder: Min radius 33% -> 50%, damage split Cold vs Heat with Heat 2x, Blast armor removal 0-50% -> 0-100% applied before blast damage
- [STATUS,DOT,BUGFIX] Slash vs Gauss Kinetic Plating: Fixed Slash status dealing full damage to Gauss while plating active; now uses damage reduction at time of proc
- [ARMOR,BUGFIX] Armor bar display: Fixed health bar staying yellow on armored enemies stripped to 0 armor for clients

**2019-10-09, Hotfix 25.8.1**

- [ARCANE,BUGFIX] Arcane Pistoleer: Fixed not giving infinite ammo at 100% efficiency for multi-bullet weapons

**2019-10-31, Update 26.0**

- [MOD] Parazon mods: Blood for Ammo refills magazine 100% on Mercy; Blood for Life 50% health orb chance; Out of Sight blinds enemies within 18m
- [WEAPON,HEADSHOT] Kuva Lich weapons: New Kuva variants (Karak, Quartakk, Ogris, Kohm, Tonkor, Drakgoon, Seer, Kraken, Brakk) with higher fire rate/reload/magazine; Kuva Chakkhurr extra headshot damage
- [ABILITY,ARMOR,HEAVY] Grendel: Passive +50 armor per consumed enemy; Nourish buffs armor/energy/damage multiplier; immune to CC procs during Heavy Attacks with Masseter
- [ABILITY,ARMOR,AOE,DOT] Ember rework: Fireball bonus damage on Heat-status targets and casting combo; Immolation gives damage resistance and boosts other abilities; Fire Blast strips armor; Inferno spreads and scales with Immolation
- [ABILITY,ARMOR] Vauban Bastille / Minelayer: Bastille strips armor of held enemies over time, gives allies armor; Flechette Orb deals Puncture; Overdriver boosts damage; Tesla Bank augment 8m Electricity burst on death
- [MOD,RELOAD] Ammo mods and Exilus: Ammo Drum and Shell Compression raised to +90% ammo; various ammo mutation drains reduced; DPS-affecting weapon mods excluded from Exilus
- **R** [MELEE,COMBO,FORMULA] Melee Phase 2 combo counter: Combo counter reworked as a spendable resource built faster by attacks, blocks, slam radial hits and thrown weapons; heavier attacks add more; combo duration shown as bar
- **R** [MELEE,COMBO,ABILITY] Combo-based abilities: Abilities using the combo counter (Ash, Atlas) scale at 25% of former values to offset easier high combo building
- **R** [MELEE,HEAVY,COMBO,FORMULA] Heavy Attacks replace Channeling: Channeling removed; Heavy Attack (alt-fire) consumes all combo counter for a combo-multiplier bonus, with none given when counter is empty; channeling mods reworked toward heavy attack damage and combo modifiers
- **R** [MELEE,SLAM,HEAVY,STATUS] Slam changes and Lifted status: Slam ragdoll removed in favor of knockback/knockdown; new Heavy Slam applies Lifted status suspending enemies; slam damage bonus tied to combo
- **R** [MELEE,FORMULA,COMBO] Melee base stats: Combo multiplier now applies to Heavy Attacks only so base damage of all melee greatly raised; base range raised and range mod calculation changed; combo duration 3s -> 5s
- **R** [MELEE,STANCE,ELEMENTS] Melee element conversion: Single-element melee weapons converted to Physical + Element for status reliability (Silva and Aegis excluded)
- [MELEE,FORMULA] Blocking: Blocking now prevents 100% damage with weapon-dependent angle (70 deg sword and shield, 45 deg dagger); blocks add combo
- [WEAPON,MELEE,CRIT] Ceramic Dagger / Heat Dagger / Dark Dagger / Sheev: Ceramic dmg 35 -> 140, status 20%, crit 10%; Heat Dagger 45 -> 14/76/56 phys + 62 Heat, crit 14%, 1.6x; Dark Dagger 35 Rad -> 58P/36S/60 Rad, status 22%; Sheev 45 -> 270, crit 13%, 2.1x
- [WEAPON,MELEE,CRIT] Karyst / Rakta Dark Dagger / Fang / Okina: Karyst 50 Toxin -> 30I/84P/72S/87 Tox, status 26%; Rakta 50 Rad -> 88P/62S/96 Rad, status 30%, crit 12%, 1.8x; Fang 30 -> 108, status 16%; Okina 40 -> 140, crit 16%
- [WEAPON,MELEE,CRIT] Ether Daggers / Fang Prime: Ether Daggers 45 -> 224, status 30%, crit 10%, 1.8x; Fang Prime 36 -> 178, status 26%, crit 26%, 1.5x -> 2.6x
- [WEAPON,MELEE,CRIT] Mk-1 Furax / Ankyros / Furax / Tekko: Mk-1 Furax 35 -> 90; Ankyros 30 -> 90; Furax 35 -> 135, crit 25%, 2.3x, status 11%; Tekko 45 -> 160
- [WEAPON,MELEE,CRIT] Ankyros Prime / Furax Wraith / Tekko Prime: Ankyros Prime 38 -> 128, crit 28%, 2.4x; Furax Wraith 35 -> 139, crit 30%, 2.7x, status 15%, initial combo 20; Tekko Prime 56 -> 180
- [WEAPON,MELEE,CRIT] Kogake / Obex / Hirudo / Korrudo / Kogake Prime / Prisma Obex: Kogake 35 -> 120; Obex 25 -> 120; Hirudo 55 -> 130, crit 30%, status 11%; Korrudo 61 -> 193; Kogake Prime 70 -> 242, status 38%; Prisma Obex 25 -> 150
- [WEAPON,MELEE,CRIT] Venka / Ripkas / Venka Prime / Ninkondi / Shaku / Ninkondi Prime / Gunsen: Venka 37 -> 140; Ripkas 55 -> 173; Venka Prime 55 -> 188, crit 32%, 2.6x; Ninkondi 45 Elec -> 90 Impact + 100 Elec; Shaku 55 -> 180, crit 18%; Ninkondi Prime 54 -> 234; Gunsen 50 -> 160
- [WEAPON,MELEE,CRIT] Redeemer / Sarpa / Redeemer Prime / Destreza / Endura / Destreza Prime: Redeemer 60 -> 180, status 22%, crit 10%, 1.8x; Sarpa 70 -> 160, status 28%, crit 14%, 2x; Redeemer Prime 80 -> 212, crit 24%; Destreza 75 -> 158, crit 28%; Endura 95 -> 200, status 36%; Destreza Prime 76 -> 170, crit 32%
- [WEAPON,MELEE] Glaive power throw: Self damage removed from Glaive power throws; Power Throw mod no longer explodes, only adds punch through
- [WEAPON,MELEE,CRIT] Kestrel / Glaive / Orvius / Cerata / Falcor / Halikar / Pathocyst / Glaive Prime: Kestrel 35 -> 84; Glaive 45 -> 105; Orvius 70 -> 195; Cerata 44 Toxin -> 19I/36P/52S/76 Tox; Falcor 78 -> 230, status 34%; Halikar 45 -> 149, crit 17%; Pathocyst 82 -> 262; Glaive Prime 50 -> 164, crit 22%
- [WEAPON,MELEE,CRIT,SLAM] Nikana line: Nikana 45 -> 142, crit/status 16%; Dragon Nikana 85 -> 188; Skiajati 77 -> 175, crit 19%, 2.1x, slam radius 3 -> 6; Nikana Prime 95 -> 198, 28%, 2.4x; Tatsu 96 -> 214, crit 16%, 2x
- [WEAPON,MELEE,CRIT] Whips and Scythe-like (Lacera/Mios/Jat Kusar/Kronen/Boltace/Ohma/Telos Boltace/Kronen Prime): Lacera 80 Elec -> 12I/38P/66S/100 Elec; Mios 80 -> 177; Jat Kusar 80 Heat -> 79I/13P/45S/81 Heat, status 19%; Kronen 65 -> 130; Boltace 85 -> 176; Ohma 100 Elec -> 76I/38S/110 Elec; Telos Boltace 85 -> 210, crit 20%; Kronen Prime 66 -> 212, crit 22%
- [WEAPON,MELEE,CRIT] Polearms and shield weapons (Orthos/Tonbo/Guandao/Cassowar/Sydon/Serro/Kesheg/Pupacyst/Lesion/Vaykor Sydon/Orthos Prime): Orthos 50 -> 175; Tonbo 80 -> 184; Guandao 90 -> 202, crit 28%; Cassowar 70 -> 188; Sydon 75 -> 225; Serro 75 Elec -> 96S/138 Elec; Kesheg 105 -> 241, crit 19%; Pupacyst 90 -> 284; Lesion 100 -> 237, crit 15%; Vaykor Sydon 85 -> 213, 2.5x; Orthos Prime 65 -> 234, crit 24%, 2.2x
- [WEAPON,MELEE,CRIT] Staves and Reapers (Bo/Amphis/Tipedo/Broken Scepter/Bo Prime/Tipedo Prime/Anku/Ether Reaper/Caustacyst/Hate/Reaper Prime): Mk-1 Bo 45 -> 90; Bo 50 -> 140; Amphis 55 -> 130, crit 13%, 1.7x; Tipedo 50 -> 124; Broken Scepter 60 -> 179; Bo Prime 70 -> 176, crit 24%, 2.6x; Tipedo Prime 76 -> 170; Anku 70 -> 170; Ether Reaper 65 -> 180; Caustacyst 75 Corr -> 17I/71P/69S/103 Corr; Hate 70 -> 230, crit 30%; Reaper Prime 75 -> 200, crit 35%, 2.5x
- [WEAPON,MELEE,CRIT] Heavy blades (Gram/Scindo/Galatine/Dark Split-Sword/Zenistar/Scindo Prime/Paracesis/War/Galatine Prime/Gram Prime): Gram 100 -> 160; Scindo 100 -> 200; Galatine 125 -> 182; Dark Split-Sword 90 Rad -> 68P/52S/100 Rad; Zenistar 130 Heat -> 80I/68S/150 Heat, disc duration 10s base scaling with combo; Scindo Prime 130 -> 250; Paracesis 144 -> 222; War 140 -> 250, 2.6x; Galatine Prime 165 -> 280; Gram Prime 180 -> 300
- [WEAPON,MELEE,CRIT] Hammers (Fragor/Magistar/Jat Kittag/Sibear/Heliocor/Sancti Magistar/Volnus/Wolf Sledge/Arca Titron/Synoid Heliocor/Fragor Prime): Fragor 115 -> 200; Magistar 80 -> 210; Jat Kittag 130 -> 200; Sibear 130 Cold -> 70I/20P/50S/100 Cold, status 30%; Heliocor 140 -> 280, crit 38%; Sancti Magistar 120 -> 240; Volnus 100 -> 220; Wolf Sledge 130 -> 259; Arca Titron 180 -> 360; Synoid Heliocor 120 -> 280, status 40%, initial combo 20; Fragor Prime 130 -> 270, crit 40%, initial combo 30
- [WEAPON,MELEE,CRIT] Machetes and Sword and Shields (Kama/Machete/Prova/Gazal/Kreska/Nami Solo/Prisma Machete/Prova Vandal/Machete Wraith/Silva and Aegis/Ack and Brunt/Cobra and Crane/Sigma and Octantis/Silva and Aegis Prime): Kama 45 -> 90, crit 12%, 1.8x; Machete 25 -> 120; Prova 35 Elec -> 52I/76 Elec, crit 14%, 2x; Gazal 52 -> 178; Kreska 70 -> 190; Nami Solo 35 -> 172; Prisma Machete 25 -> 193; Prova Vandal 48 -> 80I/118 Elec; Machete Wraith 45 -> 211, 2.1x; Silva and Aegis 35 -> 98; Ack and Brunt 50 -> 149; Cobra and Crane 100 -> 296 with split 90/10 -> 70/30 Impact/Puncture; Sigma and Octantis 60 -> 174; S&A Prime 120 -> 318
- [WEAPON,MELEE,CRIT] Swords (Skana/Jaw/Cronus/Heat/Pangolin/Plasma/Mire/Ether/Dark Sword/Prisma Skana/Krohkur/Broken War/Dakra Prime/Skana Prime): Skana 35 -> 120; Jaw 44 -> 120; Cronus 35 -> 106; Heat Sword 35 -> 147; Pangolin 37 -> 150; Plasma 35 Elec -> 34I/12P/88S/66 Elec; Mire 35 -> 23I/23P/47S/65 Tox; Ether 37 -> 192; Dark Sword 35 Rad -> 120P/60S/80 Rad, status 40%; Prisma Skana 35 -> 170, 2.2x; Krohkur 70 -> 217, 2.3x; Broken War 90 -> 187, crit 35%, 2.2x; Dakra Prime 60 -> 170, crit 36%, 2.4x; Skana Prime 42 -> 210, 2.6x
- [WEAPON,MELEE,CRIT] Dual weapons (Dual Skana/Nami Skyla/Dual Kamas/Dual Heat Swords/Dual Zoren/Dark Split Sword/Dex Dakra/Dual Cleavers/Dual Ichor/Dual Raza/Dual Kerez/Twin Basolk/Dual Ether/Dual Kamas Prime/Prisma Dual Cleavers/Twin Krohkur/Nami Skyla Prime): Dual Skana 35 -> 120; Nami Skyla 50 -> 125; Dual Kamas 42 -> 96; Dual Heat 35 -> 147; Dual Zoren 30 -> 70; Dex Dakra 65 -> 142; Dual Cleavers 35 -> 157; Dual Raza 48 -> 110; Dual Kerez 44 -> 115; Dual Ether 40 -> 180, 2x; Dual Kamas Prime 70 -> 160; Prisma Dual Cleavers 35 -> 133; Twin Krohkur 70 -> 250; Nami Skyla Prime 60 -> 180, 2x
- [WEAPON,MELEE,CRIT] Nunchaku and exalted-adjacent (Lecta/Atterax/Scoliac/Galvacord/Secura Lecta): Lecta 45 Elec -> 20P/25S/56 Elec; Atterax 45 -> 129; Scoliac 55 -> 150, status 29%; Galvacord 80 -> 210; Secura Lecta 75 Elec -> 30P/66S/80 Elec, crit 15%
- [WEAPON,MELEE] Stance-weapon base damage list: Base damage of other melee types raised (e.g. Dagger 68 -> 224, Staff 80 -> 224, Sword 72 -> 224, Polearm 101 -> 244, Scythe 79 -> 309, Hammer 146 -> 252, Heavy Blade 146 -> 286)
- **R** [MOD,MELEE,COMBO,FORMULA] Blood Rush: Now stacking multiplier from combo counter, +60% per combo tier
- **R** [MOD,FORMULA,STATUS] Condition Overload: Now multiplies base damage by 120% per status effect on target instead of exponential final-damage stacking; Lifted status counts toward it
- **R** [MOD,MELEE,COMBO] Melee mod rework: Corrupt Charge adds big combo but faster drain; Covert Lethality +16 initial combo and 100% finisher damage; Gladiator set combo multiplier up to 60%; Killing Blow boosts heavy damage; Life Strike heals on heavy; Maiming Strike stacking +150% base
- [MOD,MELEE,STATUS,CRIT] Melee mod rework 2: Weeping Wounds +40% status per combo tier; Quickening +40% attack speed +20% combo chance; True Punishment +40% crit chance, -10% combo chance; Reflex Guard +100% combo chance blocking; Enduring Affliction boosts status vs Lifted
- **R** [MOD,MELEE,FORMULA] Reach / Primed Reach: Range calculation normalized so short-range weapons benefit more; Spring-Loaded Blade max 2 extra range stacks
- [ARCANE,MELEE,COMBO] Exodia arcanes and Zenurik: Exodia Triumph +50% combo chance on hit; Valor +200% combo chance vs Lifted; Brave +5 energy per heavy kill (3x stack); Inner Might +60% combo efficiency
- [ABILITY,WEAPON,MELEE,HEAVY] Exalted weapons: Garuda Claws damage 72 -> 180; Exalted Blade and Iron Staff gain Heavy Attacks and combo functionality
- **R** [STATUS,DOT,ARMOR,FORMULA] Heat status: Heat procs now reduce target armor to 50% of original, refreshing duration on new procs; stacking procs increase damage per tick
- **R** [FORMULA,ELEMENTS,MOD,WEAPON] Innate damage normalization: Innate weapon damage is added first to base damage, then damage percentages are renormalized so elemental mods stack as expected
- [WEAPON,FALLOFF] Catchmoon: Damage falloff reduced from 100 to 10
- [ABILITY] Titania Thorns / Lantern: Thorns Tribute now reflects and reduces damage; enemies under Lantern have damage dealt at ability end
- [WEAPON,STATUS,ABILITY] Tekko Prime / Atlas: Tekko Prime gains extra status chance when used with Atlas
- [ABILITY,BUGFIX] Mirage Eclipse: Fixed damage buff not increasing Miter shots and their Slash procs

**2019-11-01, Hotfix 26.0.3**

- [MELEE,HEAVY,BUGFIX] Phase 2 heavy attack fixes: Zaws now block 100% damage; Quickening attack speed fixed; Prova/Kreska/Sheev/Machete/Kama/Destreza etc. now consume combo on heavy attack

**2019-11-05, Hotfix 26.0.4**

- [WEAPON,RELOAD] Kuva Tonkor: Reload 1.7s -> 1.5s
- [ABILITY] Nyx Psychic Bolts: Infested speed debuff now affected by Power Strength

**2019-11-06, Hotfix 26.0.5**

- [ABILITY,AOE] Grendel Feast / Regurgitate: Feast expel damage scales with number and level of enemies plus radial AoE; Regurgitate radius 3/3/3/3 -> 3/4/5/5 with more damage scaling
- [STATUS,BUGFIX] Kuva Lich Thralls: Fixed Thralls being immune to status procs
- [MELEE,COMBO,SLAM,BUGFIX] Client combo counter: Fixed client ground slam with no target refreshing combo; fixed client Initial Combo modifier

**2019-11-07, Hotfix 26.0.6**

- [MELEE,COMBO,ARCANE,BUGFIX] Exodia Valor: Fixed increasing combo on every hit instead of only on Lifted enemies
- [WEAPON] Kuva weapon Valence Transfer: New mechanic to replace a Kuva weapon innate damage bonus with another duplicate's

**2019-11-14, Hotfix 26.0.7**

- [WEAPON,AOE] Kuva Ogris: Base damage before elemental bonus 454 -> 714
- [WEAPON,AOE,ELEMENTS,BUGFIX] Kuva impact+explosion weapons: Fixed Kuva elemental bonus applying only to impact and not explosion (Kuva Ogris, Ayanga), giving far less damage than expected
- [MELEE,HEAVY,COMBO] Phase 2 balance: Hold Melee performs heavy attack again; Glaive hit damage no longer uses combo multiplier, only explosion does; Zenistar disc recall explosion uses combo multiplier
- **R** [MOD,CRIT,MELEE,HEAVY] True Steel / Sacrificial Steel: True Steel crit chance 60% -> 120% and Sacrificial Steel 88% -> 220% at max rank, doubled for Heavy Attacks
- [WEAPON,MELEE,CRIT] Dark Split-Sword (Heavy Blade): Crit chance 10% -> 15%, Puncture 68 -> 78
- [STANCE,MELEE] Crimson Dervish stance: Increased damage and combo-point value of Twisting Flurry and Coiling Impale combos
- [AOE,FORMULA] Launcher AoE stat: Arsenal now lists AoE damage as separate stat with radius, previously merged with on-hit damage
- [MELEE,COMBO,BUGFIX] Combo curse over 100%: Fixed gaining combo with a negative combo-chance Riven curse over 100%

**2019-11-19, Hotfix 26.0.8**

- [WEAPON,AOE] Embed Delay stat: New Arsenal stat for delayed-explosion AoE weapons (Zakti, Lenz)

**2019-11-22, Update 26.1**

- **R** [MELEE,CRIT,MOD,HEAVY] Melee Riven crit and Steel mods: Melee Riven crit chance doubled with 2x for Heavy; Amalgam Ripkas 187% crit (x2 heavy); True Punishment now +100% combo chance, -50% combo duration
- [MELEE,COMBO,STANCE] Venka Prime / Defiled Snapdragon: Venka Prime combo cap 220 -> 240; Defiled Snapdragon gains Slash procs on several combo attacks
- [MELEE,COMBO,BUGFIX] Riven combo curse: Fixed 'chance to not gain combo' curse not applying at all; reworded to chance to gain combo count
- [ABILITY,STATUS] Garuda Seeking Talons: Charge time reduced ~15%, status chance 50% -> 75%
- [ABILITY,STATUS,BUGFIX] Mirage Eclipse light buff: Restored light buff when Mirage on fire and when under Electricity status
- [STATUS,AOE,ELEMENTS,BUGFIX] AoE status on kills: Fixed AoE status effects such as Electricity or Gas not occurring on killing blows
- [ABILITY,BUGFIX] Mirage Hall of Mirrors: Fixed clones dealing modded damage in Grendel's No Mods Mode

**2019-11-26, Hotfix 26.1.3**

- [MELEE,SLAM,HEAVY] Zaw heavy slams / Paracesis: Added Lifted status to Ooltha, Rabvee and Paracesis heavy slam radial attacks

**2019-12-13, Update 27.0**

- [WEAPON,FALLOFF] Arch-Guns in Archwing mode: Minimum falloff damage increased from 10% to 50%
- [ABILITY,SCALING] Vauban Flechette Orb: Damage multiplier now scales with average enemy level in range
- [ARMOR,BUGFIX,FACTION] Grineer Guardsmen: Fixed blocking 100% of damage
- [BUGFIX] Lifted status on Sentients: Fixed Sentients and similar enemies glitching under Lifted status

**2019-12-16, Hotfix 27.0.3**

- [WEAPON] Zetki Cryphon: Stats corrected so it deals more damage than base Cryphon (Railjack weapon, probably not relevant to Warframe damage)

**2020-01-09, Hotfix 27.0.9**

- [ABILITY,BUGFIX] Saryn Toxic Lash: Removed redundant Damage Blocked stat

**2020-01-11, Hotfix 27.0.10**

- [WEAPON,CRIT,HEALTH,BUGFIX] Korrudo: Fixed inheriting Hirudo's Health on Critical Hits mechanic
- [WEAPON,BUGFIX] Redeemer series: Fixed Arsenal showing 10x damage; in missions damage was correct

**2020-01-23, Hotfix 27.0.12**

- [MOD,RELOAD,BUGFIX] Tactical Reload / Lock and Load / Eject Magazine: Fixed not functioning for Clients

**2020-02-04, Update 27.1**

- [WEAPON] Valence Fusion: Fusing Kuva weapons boosts innate damage bonus (e.g. 25% into 40% gives 44%), up to a perfect 60%
- [ABILITY,STATUS] Baruuk augments: Reactive Storm gives Desert Wind +35% status chance and matching enemy weakness damage type; Endless Lullaby retriggers Lull
- [ABILITY,SHIELDS] Hildryn Balefire Surge / Garuda Bloodforge: Balefire Surge restores 250 shields per full charge (750 on nullifier bubble); Bloodforge reloads weapon to 100%
- [COMPANION] Converted Kuva Liches: Converted Lich damage per second with damage bonus upgrade increased 3x
- [MELEE,HEAVY] Heavy attack input: Heavy attacks no longer triggered by holding E, only alt-fire (reverts 26.0.7 hold-melee change)
- **R** [STATUS,AOE,BUGFIX] Explosion and embed damage: Fixed projectile explosion and embed damage not using status chance upgrades
- [ABILITY,BUGFIX] Oberon Hallowed Ground: Fixed damage dramatically increasing during The Index when in Operator mode
- [MELEE,BUGFIX] Follow-Through with shield weapons: Fixed Follow-Through stat changing when Sigma & Octantis and Cobra & Crane have a Stance mod
- [ABILITY,BUGFIX] Hall of Mirrors: Fixed clones not shooting last round in magazine

**2020-03-05, Update 27.2**

- **R** [FORMULA,ARMOR,HEALTH,SHIELDS,SCALING] Enemy Armor/Health/Shield scaling: Enemy armor, health and shields rebalanced from an exponential curve to an S curve (no numbers given); enemy damage output roughly unchanged
- **R** [ELEMENTS,STATUS,SHIELDS,DOT,FORMULA] Slash status vs Shields: Slash status no longer bypasses Shields and instead deals damage over time to them; Slash status still bypasses Armor
- **R** [ELEMENTS,ARMOR,SHIELDS,FORMULA] Toxin vs Armor / Shields: Toxin vs Armor changed from +25% bonus to neutral; Toxin still bypasses Shields (not Armor)
- [SHIELDS,HEALTH,ARMOR] Player (Tenno) Shield/Health/Armor type: Players get their own TENNO defense type with all weaknesses/resistances neutral; player shields reduce 25% of incoming damage; shield recharge delay 1s if partially depleted, 4s if fully depleted
- **R** [SHIELDS,FORMULA,HEADSHOT] Shield Gating: Shield Gating added: a hit that breaks last shields cannot pass into Health and grants brief Health protection. Corpus enemies also gated; headshots/weakpoints bypass it; 5% of damage on the gate hits Health
- [FACTION] Infested damage: Infested melee attacks deal more damage to players (no numbers given)
- **R** [ARCANE,MOD] Arcane ranks and duplicates: Warframe/Operator Arcane max rank 3 -> 5 with rank 5 roughly 1.5x prior power; equipping two of the same Arcane no longer allowed; 21 Arcanes needed for max rank
- [ARCANE,CRIT,FIRERATE,MELEE,HEADSHOT] Rank 5 Arcane values (weapon damage): Rank 5: Acceleration 30% for +90% fire rate 9s; Avenger 21% for +45% crit chance; Awakening 60% +150% pistol dmg; Blade Charger 30% +300% melee dmg; Fury 60% +180% melee dmg; Precision 100% +300% pistol dmg; Rage 15% +180% primary dmg
- [ARCANE] Rank 5 Arcane values (other): Rank 5: Primary Charger 30% +300% primary dmg; Strike 15% +60% attack speed; Tempo 15% +90% shotgun fire rate; Velocity 90% +120% pistol fire rate; Momentum 60% +150% sniper reload; Guardian +900 Armor; Tanker +1200 Armor
- [ARCANE,ELEMENTS] Magus Arcanes rank 5: Magus Arcanes: enemy Heat resistance -65% and Puncture resistance -65% options; Operator Heat damage +20% stacking 7x; mine dealing 60% health as Puncture; Electricity burst 80% of max Health to robotics
- **R** [AOE,FALLOFF,FORMULA] Self Damage removal / AOE falloff: Self damage replaced by Stagger; AOE weapons get about +20% radius and 90% radial damage falloff (10% damage at outer edge); Stagger weapons get ~20% damage buff (note also mentions 50% falloff); Cautious Shot now rifle compatible
- **R** [STATUS,FORMULA,MULTISHOT] Status chance above 100%: Status chance over 100% lets a single damage instance create two status effects (e.g. 200% with Blast+Toxin gives both); Multishot gets its own stat; display fix for Status vs Multishot; Crit stats unaffected by multishot
- **R** [STATUS,MULTISHOT,WEAPON] Shotgun status chance: Shotgun status now treated per pellet (99% gave roughly 35% per pellet, 100% gave 100%); all Shotgun status chance buffed by x3 or greater
- **R** [STATUS,FORMULA] Elemental status chance multiplier: Removed the 0.25x multiplier on elemental status chance, making elemental status 4x more likely
- **R** [STATUS,FORMULA] Stacking status effects (general): Duplicate status effects now stack with per-type escalating effects; Tenno can only have 1 stack of a status from enemies; Slash damage numbers capped at 10 shown (damage unaffected)
- **R** [STATUS,ELEMENTS] Impact and Puncture status stacking: Impact repeats escalate Impact efficacy; Puncture: first makes enemy deal 30% less damage, +5% per extra stack up to 75% cap, 6s each
- **R** [STATUS,ELEMENTS] Cold and Blast status stacking: Cold: 25% slow, +5% per stack to 70% at 10 procs, 6s each. Blast: reduces enemy accuracy 30%, +5% per stack up to 75% at 10 stacks, 6s each
- **R** [STATUS,ARMOR,ELEMENTS] Corrosive status stacking: Corrosive: first strips 26% Armor, +6% per stack up to 80%, each lasts 8s (previously infinite duration and 100% efficacy)
- **R** [STATUS,ELEMENTS,SHIELDS] Radiation and Magnetic status stacking: Radiation: 100% damage to allies, +50% per stack up to 550%, 12s. Magnetic reworked: +100% shield damage, +25% per stack up to 325%, no shield regen, 6s
- **R** [STATUS,ELEMENTS,DOT] Viral, Toxin, Gas, Electricity status: Viral now +100% Health damage (2x), +25% per stack up to 325% (4.5x), no longer halves health; Toxin and Gas base duration 6s; Gas does AoE gas DoT instead of forced Toxin; Electric AoE can recur during stun
- [STATUS,MOD,FACTION] Faction Auras: Corrosive Projection, Shield Disruption, Infested Impedance rank values rescaled so they no longer remove 100% of defenses (numbers not given in note)
- [STATUS,MOD] Standalone Status Chance mods: Rifle Aptitude, Melee Prowess, Sure Shot 15% -> 90% status chance; Shotgun Savvy 30% -> 90%
- [ABILITY,STATUS] Saryn Miasma: Miasma now applies a single Viral status on its initial hit rather than on each damage tick, due to new Viral stacking
- [ABILITY,STATUS,MOD] Baruuk Reactive Storm: Augment's status chance and damage-type matching now also apply to Serene Storm AOE waves
- [WEAPON,FALLOFF] Corvas, Fluctus, Grattler (Arch-guns): Projectile speed/lifetime increased so they reach their intended falloff range (no numbers given)
- [SCALING,HEALTH,SHIELDS] Excavation objective scaling: Excavators had flat 500 Shield and 2500 Health; now scale with mission level like Mobile Defense terminals; shield regen becomes percent of health
- [ARMOR] Warframe base Armor: Base Armor increased on many (mostly squishy) Warframes/Primes (no numbers given)
- [WEAPON,BUGFIX] Kuva weapons innate damage: Fixed only 1 Kuva weapon keeping its innate bonus damage when claiming multiple via Claim All; retroactively restored the lost bonuses
- [MELEE,SLAM,MOD,BUGFIX] Arca Titron / Slam Capacitor: Fixed Arca Titron attacks with Crushing Ruin/Shattering Storm not consuming Slam Capacitor charges yet keeping damage multiplier; also fixed charges consumed on combo slams without releasing AOE

**2020-03-05, Hotfix 27.2.1**

- [WEAPON,STATUS] Cernos Prime: Status chance per projectile 10% -> 30%
- [STATUS,BUGFIX] Impact status stagger: Fixed multiple Impact status effects in a single damage event causing incorrect Stagger

**2020-03-06, Hotfix 27.2.2**

- [AOE,FALLOFF,WEAPON] AoE weapon radial falloff: Radial falloff reduced for a list of AoE weapons that were all previously 90% (list and new values not included in note)
- [STATUS,MOD,ABILITY] Exalted Blade / Desert Wind status: Base status chance of Exalted Blade and Desert Wind 15%; Chromatic Blade augment max 50% -> 300% status, Reactive Storm 35% -> 250% (now stack like normal status mods)
- [STATUS,WEAPON,BUGFIX] Multi-fire weapons status calc: Fixed some weapons with multiple fire iterations not using the new per-shot status calculation like Shotguns
- [MOD,ABILITY,BUGFIX] Aviator/Aerodynamic/Agility Drift: Fixed Titania and Hildryn gaining 100% damage reduction in airborne forms (Razorwing, Aegis Storm) with these mods

**2020-03-24, Update 27.3**

- **R** [STATUS,COMBO,MELEE] Impact status stagger: 5+ Impact procs now cause a big stagger instead of knockdown/ragdoll; each Impact status adds 10% chance for a Parazon Finisher opening on enemies under the health threshold
- **R** [STATUS,DOT,AOE,ELEMENTS] Gas status: Gas radial DoT keeps ticking after host dies; Gas AoE radius grows with stacks up to 10; Toxic Ancient aura Gas resistance removed
- [STATUS,MOD] Hammer Shot / Shattering Justice / Stunning Speed: Status chance Hammer Shot 40% -> 80%, Shattering Justice 20% -> 90% (now multiplicative rank-up), Stunning Speed 10% -> 30%
- **R** [STATUS,FACTION,FORMULA] Kuva Lich status rules: Status effects on Kuva Liches capped at 4 stacks (Impact 6); Radiation does not change faction and instead increases damage taken from enemies that turned on the Lich
- [ARCANE,STATUS] Magus Lockdown: Magus Lockdown no longer applies Puncture damage to tethered enemies (made CC only)
- [WEAPON,STATUS] Gunblade weapons: Status chance of Gunblade-type weapons increased to match new Shotgun status values (no numbers given)
- [SHIELDS,BUGFIX] Shield-direct damage types: Fixed enemies with damage types that hit Shields directly (e.g. Sentient Battalyst) also damaging your Health
- [ABILITY,STATUS,BUGFIX] Garuda Seeking Talons: Fixed enemies marked by Seeking Talons not being prone to receiving Slash status

**2020-03-31, Hotfix 27.3.6**

- [WEAPON,RELOAD] Corinth Prime: 20-round magazine; reload applies to whole magazine rather than shell by shell; adds remote-detonated airburst alt fire

**2020-04-07, Hotfix 27.3.9**

- [WEAPON,MULTISHOT,BUGFIX] Corinth Prime alt fire: Fixed alt fire not being affected by Multishot mods

**2020-04-22, Hotfix 27.3.16**

- [WEAPON,MOD,BUGFIX] Basmu: Fixed Basmu healing pulse receiving exponential copies of equipped mods per pulse, causing unintended damage

**2020-05-01, Update 27.4**

- [WEAPON,MULTISHOT,STATUS] Twin Grakatas: Status chance increased to match its two-rounds-per-shot mechanic (no numbers given)
- [WEAPON] Simulor / Synoid Simulor: Per-stack orb damage and vortex explosion damage increased; single orb lifetime shortened; max 3 active vortexes; orbs needed for full vortex 3 -> 4 (no damage numbers)
- [MOD,MULTISHOT] Conclave mods converted to PvE (Shrapnel Rounds): Marelok mod Shrapnel Rounds: +200% Multishot, -66% Damage
- [MOD,HEADSHOT] Conclave mods converted to PvE (Brain Storm, Skull Shots, Double Tap): Brain Storm (Grakata) headshot +100% ammo efficiency 1s; Skull Shots (Viper) headshot +100% 2s; Double Tap (Latron) on hit +20% damage on next hit for 2s
- [WEAPON] Archmelee: Veritux, Onorix: Archmelee damage Veritux 300 -> 360 (note also shows 470); Onorix 290 -> 320 (note also shows 412)
- [WEAPON,STATUS,CRIT] Archmelee: Agkuza, Kaszas: Agkuza damage 350 -> 436, status 10% -> 15%; Kaszas damage 325 -> 392, status 15% -> 20%, crit 10% -> 15%
- [WEAPON,STATUS,CRIT] Archmelee: Rathbone, Knux, Centaur, Prisma Veritux: Rathbone dmg 280 -> 340 (450 also shown), status 7.5% -> 12%, crit 15% -> 20%; Knux dmg 325 -> 340 (445), crit 10% -> 13%; Centaur 280 -> 290 (376); Prisma Veritux 300 -> 320 (394), crit 15% -> 30%
- [WEAPON,CRIT,ELEMENTS] Velocitus (Archgun): Quick shot 200 Magnetic -> 150 each Impact/Puncture/Slash/Magnetic, crit 25% -> 30%; charged shot 1200 Magnetic -> 400 each of 4 types, crit 30% -> 60%, crit damage 3x -> 3.6x
- [WEAPON,CRIT,FALLOFF,RELOAD] Corvas and Kuva Ayanga (Archguns): Corvas min falloff damage 175 -> 440, charged crit damage 2.6x -> 3x; Kuva Ayanga ammo regen delay 1s -> 0.7s, regen rate 10 -> 66, min falloff damage 120 -> 137
- [WEAPON,BUGFIX] Prisma Burst Laser: Fixed fire rate mods not working on the weapon
- [WEAPON,MULTISHOT,BUGFIX] Ocucor: Fixed homing energy tendril not being affected by Multishot
- [STATUS,FACTION,BUGFIX] Lech Kril Viral: Fixed Lech Kril not being affected by Viral status (Lich-style status treatment)
- [MOD,BUGFIX] Exodia Contagion: Fixed projectiles ignoring Limbo Rift state so damage could cross the Rift

**2020-05-01, Hotfix 27.4.1**

- [ABILITY,MOD,BUGFIX] Atlas Rumbled augment / Pressure Point: Fixed Rumbled absorption not blocking all damage and Pressure Point style damage mods not affecting damage

**2020-05-04, Hotfix 27.4.2**

- **R** [CRIT,BUGFIX] Projectile critical chance: Fixed projectiles having more critical chance than intended (bug introduced by 27.4 mainline)

**2020-05-07, Hotfix 27.4.4**

- [ABILITY,BUGFIX] Rhino Iron Skin: Fixed some damage/status effects bypassing Iron Skin

**2020-05-12, Update 27.5.0**

- [MOD,WEAPON] Double Tap (Latron): Double Tap stacks up to 20x outside Conclave (20% bonus damage per hit); fixed buff resetting every shot instead of on miss
- [ABILITY,BUGFIX] Nezha Warding Halo: Fixed Warding Halo blocking 100% of damage instead of intended 90%

**2020-05-20, Hotfix 27.5.4**

- [ABILITY,CRIT] Valkyr Hysteria (Enraged) and Atlas passive: Valkyr Hysteria Enraged: damage +200%, crit chance +200%, 15s duration with matching cooldown; Atlas Rubble Heap: above 1400 Rubble Landslide costs no energy, 2x damage, 2x speed
- [MOD,COMBO,MELEE,BUGFIX] Blood Rush / Gladiator set / Weeping Wounds: Fixed bonuses not resetting if you are Operator when the combo expires

**2020-05-21, Hotfix 27.5.5**

- [MOD,CRIT,COMBO,BUGFIX] Blood Rush: Fixed crit chance boost not resetting when melee combo counter resets

**2020-06-11, Update 28.0**

- [WEAPON,MELEE,FIRERATE,BEAM] Kitgun grips (Brash, Shrewd, Steadyslam, Tremor): New grips trade damage for fire rate (Brash, Shrewd) or increase damage and slow fire rate (Steadyslam, Tremor); Brash also adds beam range (no numbers)
- [ABILITY,DOT] Protea abilities: Blaze Artillery turret damage increases per hit and pierces; Temporal Anchor re-emits damage taken during the ability back to enemies on deactivation
- [WEAPON,AOE,FALLOFF] Kuva Bramma: Reserve ammo 15 -> 5; cluster bombs on impact 7 -> 3; cluster projectile falloff 100% -> 50%
- [ABILITY,MELEE,CRIT,STATUS] Garuda's Talons: Damage 180 -> 248, status chance 30% -> 36%, crit chance 10% -> 20%
- [SHIELDS,MULTISHOT,BUGFIX] Shield Gating (Clients): Fixed Shield Gating being ignored by multi-projectile weapons for Clients so Host and Client shots behaved differently
- [COMPANION,STATUS,CRIT,BUGFIX] Daikyu with Kubrow mods: Fixed Daikyu not properly affecting Mecha Overdrive/Hunter Synergy buffs, giving much lower status/crit link than expected

**2020-06-12, Hotfix 28.0.3**

- [MOD,ABILITY,BUGFIX] Atlas Landslide: Fixed mods giving base damage (e.g. Pressure Point) not applying to Landslide

**2020-06-12, Hotfix 28.0.4**

- [CRIT,MELEE,BUGFIX] Glaive mid-air detonation: Fixed Critical hits not triggering on Glaive mid-air detonations

**2020-06-17, Hotfix 28.0.5**

- [WEAPON,BEAM,FIRERATE] Kitgun grips and chambers: Tombfinger charge time: Brash 0.8s -> 0.5s, Steadyslam 0.8 -> 1.1s, Tremor 0.8 -> 1.4s; Gaze range with Steadyslam 12m -> 20m; Brash/Shrewd damage reduction lowered (Brash Catchmoon -38 -> -24, Shrewd Catchmoon -19 -> -12, etc.)
- [SCALING,BUGFIX] Tar Mutalist Moa / Sapping Osprey: Fixed these enemies doing ridiculous amounts of damage at high levels

**2020-06-24, Hotfix 28.0.6**

- [ABILITY,DOT] Protea Blaze Artillery and Shrapnel Vortex grenade: Shrapnel Vortex grenade damage doubled; Blaze Artillery duration +1s and damage multiplier doubled; now shoots through Volt's Shield without gaining its buffs
- [SHIELDS,COMPANION,FORMULA] Shield Gating for Companions: Companions get Shield Gating: blocks 100% damage for 1000ms on first break, 300ms if shields break again without fully recharging
- [MELEE,HEAVY,COMBO,BUGFIX] Stropha / Gunblade heavy attacks: Fixed Stropha heavy attack not gaining damage from combo stacks and not gaining combo from ragdolling enemies; Gunblade heavy now expels combo as intended
- [MOD,MELEE,BUGFIX] Condition Overload / Precision Strike: Fixed Condition Overload not affecting thrown Glaive damage; fixed Precision Strike buffing explosive secondaries

**2020-07-08, Update 28.1**

- **R** [STEELPATH,SCALING,HEALTH,ARMOR,SHIELDS] The Steel Path: Steel Path enemies are +100 levels with 1.5x multiplier on Health+Armor+Shields (total 2.5x; test was 1.75x); Archwing missions only +50 levels and no multiplier; Eximus can drop Steel Essence
- [MELEE,COMBO,ABILITY] Xoris combo interaction: Certain Warframe abilities and Exalted weapons now reset the melee combo counter only when the Xoris is used
- [MOD,COMBO,STATUS,BUGFIX] Relentless Combination: Fixed mod not building melee combo from Slash status effects

**2020-07-14, Update 28.2**

- [HEALTH,SCALING,BUGFIX] Junction Specters: Fixed Junction Specters having Health/Shield/Armor overrides (e.g. Mag Specter base Health 75 -> 1800 now matches Codex)

**2020-08-12, Update 28.3**

- [ABILITY,DOT] Trinity Well of Life: Passively heals allies (100 HP/s in 8m); shooting target gives allies 1% of damage dealt; target Health no longer increased, damage now stored and dealt at end of ability
- [ABILITY,STATUS,ELEMENTS] Frost abilities Cold status: Cold status count 1 -> 6 for certain Frost abilities (restoring pre-27.2 behavior)
- [ABILITY,STATUS] Ivara Artemis Bow / Wukong Iron Staff: Artemis Bow now 20% status chance per projectile; Wukong Iron Staff now 100% damage block
- [ARCANE,ELEMENTS] Operator Amp conversion Arcanes: Amp damage conversion Arcanes now convert up to 98% max so some Void damage always remains
- [ARMOR,SCALING,BUGFIX] Jackal Grid Wall: Jackal Grid Wall damage increased but no longer applies status; fixed damage not ticking when standing underneath

**2020-08-25, Update 29.0**

- [MOD,ELEMENTS,STATUS] Saxum / Jugulus / Carnis mod sets: Pistol and melee set mods give +90% Impact/Puncture/Slash and +60% status chance; Warframe pieces give Armor/Health; set bonuses: Saxum explosion 30% max Health Impact, Jugulus slam tendrils 75 Puncture, Carnis evasion
- [ABILITY,FORMULA] Helminth damage-buff limits: Mirage Eclipse infused: damage increase 150% and damage reduction capped 75%; Rhino Roar damage 30%; Valkyr Warcry attack speed 30%; Wukong Defy armor capped 750; only one damage-buffing ability per Warframe
- [ABILITY,ELEMENTS] Xaku kit: Passive 25% chance incoming weapon damage passes through; Xata's Whisper converts weapons to Void damage; Vast Untime 75% damage reduction and Void vulnerability; Gaze/Deny reduce enemy defenses
- [MOD,CRIT,STATUS,WEAPON] New prime weapon mods: Hata-Satya +1.2% crit chance per hit capped at 500% (resets on reload/holster); Bhisaj-Bal +90% status chance; Damzav-Vati +240% viral damage; Zazvat-Kar +75% ammo efficiency airborne
- [WEAPON] Quellor: Alt fire ammo cost 75 -> 50

**2020-08-26, Hotfix 29.0.2**

- [ABILITY,HEALTH,BUGFIX] Necramech Storm Shroud / Deimos enemies: Storm Shroud damage immunity 1 -> 0.8 (now like Iron Skin); fixed some Deimos enemies having wrong Health and Armor types

**2020-09-01, Hotfix 29.0.6**

- [WEAPON,ELEMENTS,BUGFIX] Zymos / Cortege: Zymos ammo pool 27 -> 51; fixed Cortege dealing wrong damage type in Heavy Weapon mode

**2020-09-03, Hotfix 29.0.7**

- [ARMOR,FACTION,BUGFIX] Heavy Gunner Armor: Fixed Heavy Gunners having almost triple their intended Armor since Heart of Deimos
- [ABILITY,STATUS,BUGFIX] Garuda Seeking Talons: Fixed ragdolling enemies not taking additional Slash status while debuffed

**2020-09-10, Hotfix 29.0.8**

- [WEAPON,HEAVY,MULTISHOT] Quassus / Zymos / Trumna: Quassus heavy projectiles 35 -> 76 with narrower spread (intended more than double damage); Zymos projectile speed 59 -> 79 and tighter multishot spread; Trumna alt fire projectile loses Punch Through
- [MOD,CRIT,BUGFIX] Hata-Satya: Fixed reflected bullets (Mesa, Mag) counting toward Hata-Satya crit buff; only Soma Prime hits should
- [SCALING,BUGFIX] Excavation spawns: Fixed certain Excavation spawns not scaling in level with other enemies

**2020-09-17, Update 29.1**

- **R** [ELEMENTS,FACTION,FORMULA] Void damage resistance: Void made true neutral: removed the 50% Void resistance on Cloned Flesh and Fossilized enemies (Eidolons, Amalgams, some bosses keep it)
- [ABILITY,ARMOR] Xaku Passive and Deny: Passive adds AOE damage reduction 25% (75% during Vast Untime); Deny damage multiplied by number of Grasp of Lohk weapons (e.g. 4 weapons = 5x)
- [ABILITY,MOD,CRIT,FORMULA] Marked for Death (Helminth): Fixed mods applying twice to shared damage; shared damage capped to target health+shield; removed crit chance from AOE; damage mult stat capped at 75% and damage types normalized
- [CRIT,WEAPON,BUGFIX] Zymos / Hata-Satya: Fixed Zymos seeking swarms unable to crit; fixed Hata-Satya not respecting Multishot for Clients

**2020-09-18, Hotfix 29.1.1**

- [MOD,HEAVY,BUGFIX] Pressure Point and Quassus: Fixed Pressure Point and derivatives not applying to Quassus heavy attack projectiles; Jugulus set now slams in 3m, stun 3s, 25 Puncture, 12s cooldown (was 10m, 75, 6s)

**2020-09-22, Hotfix 29.1.2**

- [WEAPON,MOD,BUGFIX] Sentinel and Moa weapons: Fixed some weapons (notably Helstrum) not being affected by magazine mods

**2020-09-29, Update 29.2**

- [ABILITY,ELEMENTS,DOT] Marked for Death: Base damage now starts at 75% and caps at 150% with mods; damage type in equals damage type out, favoring DoT types
- [WEAPON,BUGFIX] Battacor: Fixed alt fire damage being the same with 1 charge or 3
- [ABILITY,BUGFIX] Cataclysm / Tesla Nervos: Fixed interaction dealing more than normal damage

**2020-10-01, Hotfix 29.2.1**

- [STATUS,FACTION] Deimos Jugulus: Removed unintended Gas status from its bone glaives; should only apply Slash

**2020-10-15, Hotfix 29.2.4**

- [ABILITY,BUGFIX] Mirage Eclipse: Fixed Eclipse damage bonus (light-intensity based) not including sunlight under Enhanced Graphics; also fixed Tusk Heavy Gunners dealing extreme damage

**2020-11-05, Hotfix 29.3.2**

- [STATUS,ABILITY,BUGFIX] Toxic Lash / Xata's Whisper: Fixed Toxic Lash and Xata's Whisper status procs each triggering the other

**2020-11-19, Update 29.5**

- [STATUS,FACTION,FORMULA] Enemy Necramechs and Acolytes status: Voidrig/Bonewidow Necramechs and Steel Path Acolytes now get Lich-style status vulnerability (with diminishing returns on abilities); Acolyte health slightly increased and scaled by squad size
- [ARCANE,COMPANION,MOD] Residual / Theorem Arcanes: Residual zone buffs: weapon damage 4% -> 12%/s stacking 15x, persist 5s -> 20s; companion damage 4% -> 24%/s within 90m; globe hits 100 -> 150 dmg and +200% vulnerability; Theorem Infection +90% -> +360% companion damage
- [MELEE,HEAVY,AOE,FALLOFF] Glaive heavy attack detonation: Glaive detonation damage increased and AOE falloff removed (then per-glaive falloff 50% -> 30-40% with guaranteed status procs); Power Throw punch through 0.6 -> 2m; Volatile mods explode on bounce
- **R** [STATUS,ELEMENTS,HEADSHOT,FORMULA] Void status effect redirect: Void status bubble now redirects projectiles to the body part it proc'd on instead of the torso, game-wide, enabling headshots
- [ABILITY,DOT,BEAM] Xaku Deny, Gaze, Zephyr/Nekros/Atlas abilities: Deny base range 25m -> 40m; Gaze radius 8m -> 12m; Spectral Scream 200 -> 400 DPS with 100% status; Soul Punch kills below 25% health; Air Burst +35% damage per enemy hit and 50% Physical (mostly Slash) status chance
- [WEAPON,CRIT,STATUS] Zaw / Exodia Contagion and Cortege: Exodia Contagion projectiles inherit crit chance/damage and status chance of the Zaw; Cortege primary fire gains Punch Through vs enemies
- [WEAPON,STATUS,FIRERATE,RELOAD] Infested weapon tweaks (unnamed in note): Listed tweaks: alt fire status 53% -> 57%, primary fire rate 4.16 -> 3.83, damage 363 -> 371, ammo pool 7 -> 9, ammo pool 95 -> 135, spine damage 60 -> 70, ammo regen delay 0.9 -> 0.5s
- [CRIT,MOD,BUGFIX] Hall of Mirrors clones / Gladiator set: Fixed Hall of Mirrors clones doing more crit damage than intended without mods; Gladiator Mods now work on Garuda's Talons; Gladiator crit chance now resets for Clients
- [MELEE,SLAM,BUGFIX] Warfan and Slicing Feathers: Fixed Warfans using sword slam when no stance equipped (reduced slam damage); Quassus and Gunsen now both get same 3 combo counter on first Slicing Feathers hit
- [MOD,AOE,BUGFIX] Concealed Explosives / Khora Whip Claw: Fixed Concealed Explosives not dealing explosive damage on direct hit with some secondaries; fixed negative damage on Whipclaw with negative Finisher Riven

**2020-11-20, Hotfix 29.5.2**

- [ABILITY,CRIT,MELEE] Exalted Ironbride: Base damage 1000 -> 1500 at max rank; crit chance 5% -> 45%; crit multiplier 1.5x -> 3x
- [WEAPON,CRIT,BUGFIX] Kuva Nukor: Fixed crit hits doing more damage to chained targets than to the initial target

**2020-11-23, Hotfix 29.5.3**

- [MOD,AOE,MELEE] Volatile Quick Return: Blast radius +100% changed to +3 (additive) because multiplicative radius over-extended high-radius Glaives

**2020-11-25, Hotfix 29.5.4**

- [MELEE,HEAVY,BUGFIX] Heavy attacks (Sigma & Octantis, Cobra & Crane, Wolf Sledge): Fixed melee heavy attacks not functioning for these weapons; Alt Fire now Heavy Attacks (detonates) the Glaive at any point of its flight

**2020-11-27, Hotfix 29.5.5**

- [HEADSHOT,FACTION] Necramech rear weakpoint: Rear weakpoint on enemy Necramechs made larger

**2020-12-01, Hotfix 29.5.6**

- [ABILITY,DOT,CRIT,MELEE] Bonewidow Meathook: Held enemies lose health over time with DoT; 1.5x damage multiplier on lifted enemies; third melee strike can crit with radial ragdoll; shield reflects blocked damage

**2020-12-10, Hotfix 29.5.7**

- [ABILITY,STATUS,MOD,BUGFIX] Bonewidow Meathook / Necramech aiming: Thrown enemies get 100% status chance; Meathook drains percent of max health; firing while hovering counts as Aiming so Critical Focus/Marked Target apply again

**2020-12-18, Update 29.6**

- [ABILITY,ELEMENTS,STATUS] Lavos abilities: Catalyze doubles damage for each element afflicting an enemy; Cedo damage increased per status effect on target; holding abilities imbues Toxin/Cold/Electricity/Heat

**2021-01-06, Hotfix 29.6.4**

- [MELEE,HEAVY,BUGFIX] Machete Wraith: Fixed heavy attack only hitting once per enemy

**2021-02-11, Update 29.8**

- [FIRERATE,MOD,BUGFIX] Heavy Weapon Riven fire rate: Fixed Fire Rate curse from a Heavy Weapon Riven affecting the equipped Primary Bow

**2021-03-19, Update 29.10**

- [MOD,STATUS,FIRERATE] Internal Bleeding / Hemorrhage: New rifle/pistol mods: Impact procs have 35% chance to also apply Slash, doubled when fire rate is below 2.5
- [WEAPON,FIRERATE,RELOAD] Carmine Penta and Athodai: Carmine Penta has higher fire rate and doubled magazine; Athodai headshot kills trigger Overdrive (max fire rate and ammo efficiency briefly)
- **R** [MELEE,COMBO,STANCE,FORMULA] Melee guaranteed staggers: Most guaranteed enemy staggers on melee hits removed (a few remain in neutral, forward block and neutral block combos), ending infinite-CC melee
- [ABILITY,CRIT] Zephyr rework: Passive +150% stacking crit chance while airborne on primary/secondary/melee; Dive Bomb damage 500 -> 4500 base at max rank; tornado pull radius includes Airburst synergy
- [MOD,CRIT,FIRERATE] Critical Delay / Creeping Bullseye: Crit chance bonus +48% -> +187%; greater effect when fire rate below 2.5; can no longer be equipped with Point Strike / Pistol Gambit respectively
- [MOD] Umbral Intensify: Max set bonus (all 3 Umbra mods) 50% -> 75%
- [MOD,FACTION,BUGFIX] Bane mods: Fixed Bane mods applying their increased damage twice

**2021-03-19, Hotfix 29.10.2**

- [MOD,MELEE,COMBO,BUGFIX] Gladiator set bonus: Fixed set bonus having returned to old additive method; restored intended stacking multiplier

**2021-04-20, Hotfix 30.0.6**

- [TAU,BUGFIX] Tau Resist: Fixed Tau Resist not reducing damage against Sentients at all

**2021-04-27, Hotfix 30.0.8**

- [MOD,ARMOR] Shock Absorber: Mod now +20% Physical Damage Resistance at max rank (no knockdown requirement) and reclassified from Exilus to normal mod

**2021-05-05, Hotfix 30.1.1**

- [MELEE,COMBO,STANCE,BUGFIX] Sigma & Octantis: Fixed initial combo not working correctly on all stances

**2021-05-12, Update 30.2**

- [ABILITY,MOD] Zephyr Airburst augment: New augment: each enemy hit by Airburst increases secondary weapon damage by 25% for 14s

**2021-07-06, Update 30.5**

- [ABILITY,CRIT] Yareli passive: Secondary weapons gain +100% critical chance after moving for 1.5s.
- [ABILITY,AOE] Yareli Riptide: Burst damage rises with each enemy trapped in the vortex (no numbers given).
- [COMPANION,ABILITY,AOE] Sister of Parvos Hound precepts: Hec shockwave 300 dmg/15m; Hinta spark 300 Electricity (10m, 7 ricochets); Wanz orbital strike 1200 Blast (7m); Frak beam 900 Heat over 4.5s; Urga specters 85% of Hound damage; Cela reflects 90% damage as Magnetic.
- [COMPANION,MELEE] Hound melee models: Akaten = Puncture+Slash, Batoten = Impact+Puncture, Lacerten = Impact+Slash melee damage types.
- [WEAPON,FIRERATE,AOE] Tenet Tetra: Slower fire rate but larger magazine; alt fire launches whole clip as a large-radius burst grenade.
- [WEAPON,FIRERATE,RELOAD] Tenet Flux Rifle: Sister-modified Flux Rifle: increased fire rate and range, recharge replaced by ammo clips.
- [WEAPON,FIRERATE,RELOAD,AOE] Tenet Arca Plasmor: Ricochet blasts with greater range, slower fire rate and reload; survivors get radiation (no numbers).
- [WEAPON,RELOAD,HEADSHOT] Tenet Spirex: Headshots speed up reload (no numbers given).
- [WEAPON,HEAVY,COMBO] Tenet melee weapons (Agendus, Exec, Livia, Grigori): Agendus heavy fires energy disks; Exec slam sends 3 shockwaves; Livia and Grigori pause combo timer when holstered and pseudo-melee abilities consume combo if weapon has infinite combo duration.
- **R** [STATUS,FORMULA] Parazon Mercy / Impact status: Mercy opportunity guaranteed below 40% HP (60% Corpus, needs shields stripped) on specific units; Impact procs now raise the Mercy threshold 4% per status up to 80%; above level 150 threshold drops 1% per 5 levels to min 10%.
- [BUGFIX,FORMULA] Kuva Lich damage attenuation: Fixed a bug in Lich damage attenuation code and polished it, since very high damage (Void Rig Arquebex) killed Liches in about a second (no numbers).
- **R** [ARCANE,MOD] Primary/Secondary Arcane slots (Adapters): New Arcane slots for Primary and Secondary weapons unlocked via Steel Path Adapters; arcanes drop from Steel Path Acolytes.
- [ARCANE] Primary/Secondary Merciless: On kill +30% damage for 4s stacking 12x, +30% reload speed, +100% ammo max.
- [ARCANE,HEADSHOT] Primary/Secondary Deadhead: On headshot kill 120% damage for 24s stacking 3x, plus +30% headshot multiplier (not for AoE headshots).
- [ARCANE,MELEE,COMBO] Primary/Secondary Dexterity: On melee kill +60% damage for 20s stacking 6x, +60% holster speed, +7.5s combo duration.
- [MOD,MELEE,FIRERATE] Berserker (Berserker Fury): Was +30% attack speed (max 75%) for 24s on crit; now +35% attack speed (max 70%) for 10s on kill, stacks 2x; can no longer be equipped with Fury.
- [MOD,MELEE,CRIT,COMBO] Blood Rush: Critical chance bonus stacking with combo multiplier lowered from +60% to +40% so one mod no longer gives consistent red crits.
- [MOD,MELEE,STATUS] Condition Overload: Melee damage per status type lowered from +120% to +80%.
- [MELEE,HEAVY,WEAPON] Glaives: Heavy attack wind-up 0.6s -> 1.2s; quick throw damage cut to about 50% of max charge (e.g. direct hit 366 -> 201, radial 549 -> 333, other glaives similar).
- [WEAPON] Kuva Nukor: General output nerfed slightly (specific numbers not in the note).
- **R** [MOD,FORMULA] Galvanized Mods: New mod series: unconditional bonus weaker than the non-Galvanized original, but On Kill stacking conditional bonuses push far above conventional mods (Galvanized Aptitude, Shot, Scope, Chamber, Crosshairs, Diffusion, Hell, Acceleration, Savvy).
- [MOD,BEAM] Ruinous Extension / Sinister Reach: Now Exilus-compatible; text changed from range to beam length.
- [MOD,CRIT,FIRERATE] Critical Delay / Creeping Bullseye / Critical Deceleration: Delay and Bullseye: crit chance 187% -> 200%, fire rate penalty -36% -> -20%. Deceleration: crit 48% -> 200%, fire rate -30% -> -20%, no longer stacks with Blunderbuss.
- [MOD,COMPANION,HEAVY,COMBO] Deconstructor melee modding: Combo and heavy-attack mods (e.g. Motus Impact) become incompatible with Hound weapons and retroactively stop working on Deconstructor/Prime.
- [ABILITY,CRIT,MELEE] Helminth Invigorations: Weekly buffs include 200% Primary Critical Chance, 250% Melee Damage, 200% Power Strength, +1000 Armor (examples).
- [ABILITY,STATUS] Helminth Sickening Pulse: Adds stacks to status effects on enemies, except Bleed/Heat/Toxin which are duplicated with fresh timers.
- **R** [FORMULA,ARMOR] Damage Resistance math: Resistance mods now apply multiplicatively on remaining damage instead of adding (4x25% = 68.5% reduction, not 100%).
- [ABILITY,BUGFIX] Excalibur Furious Javelin: Fixed buff becoming permanent and stacking on itself via recasting.

**2021-07-06, Hotfix 30.5.1**

- [ARMOR,ABILITY] Yareli: Base armor 65 -> 100.

**2021-07-07, Hotfix 30.5.2**

- [CRIT,ABILITY] Yareli passive: Critical chance bonus 100% -> 200%.
- [ABILITY,DOT,ELEMENTS] Yareli Sea Snares: Damage type changed to Cold; damage-over-time increase per second 80 -> 125.
- [ABILITY,ELEMENTS] Yareli Aquablades: Base damage 250 -> 500.
- [ABILITY,ELEMENTS,AOE] Yareli Riptide: Damage type changed to Cold; damage scaling per enemy caught 25% -> 50%.

**2021-07-09, Hotfix 30.5.3**

- [WEAPON,RELOAD] Ambassador / Tenet Diplos: Ambassador magazine 96, ammo pool 960; Tenet Diplos magazine 92, ammo pool 460.
- [BUGFIX,MOD,CRIT] Helminth Primary Crit Invigoration: Fixed Primary Critical Chance invigoration not buffing primary shotguns.
- [ARCANE,MELEE] Exodia Contagion (Zaw): Missed note: can only activate once while airborne; must touch ground to trigger again.

**2021-07-17, Hotfix 30.5.4**

- [MELEE,BUGFIX] Melee Follow Through: Reverted the unintended Follow Through (range) nerfs to melee classes from 30.5.
- [WEAPON] Kuva Grattler (Arch Gun): Normalized to Heavy Weapon stats: Impact 100 -> 50, AoE damage 205 -> 155.
- [WEAPON,HEADSHOT] Tenet Agendus projectile: Removed headshot damage bonus on the projectile.
- **R** [HEADSHOT,SHIELDS,BUGFIX,FORMULA] Headshot shield bleed-over: Fixed headshots dealing double damage when damage bleeds over from Shields to Health.

**2021-07-29, Hotfix 30.5.5**

- [WEAPON,MELEE,COMBO] Vastilok: Punch Through 1 -> 1.3; fixed it using the old combo multiplier (at 40 hits now 3.0 not 2.5).
- [MOD,STATUS,BUGFIX] Galvanized Mods: Fixed bonus damage from status on target not working reliably on many weapons.

**2021-08-04, Update 30.6**

- [MOD,STATUS,BUGFIX] Galvanized Mods / Catchmoon: Fixed Galvanized mods not working with Catchmoon's guaranteed Impact proc.

**2021-08-10, Hotfix 30.6.1**

- [COMPANION,ABILITY,BUGFIX] Hound Reflex Denial Precept: Reworked like Nyx Absorb with capped damage per burst redirected back at players; also player Hounds now redirect full damage not just base.
- [WEAPON,BUGFIX] Buzlok alt fire: Fixed homing causing most shots to deal no damage.

**2021-09-08, Update 30.7**

- [ABILITY,AOE] Yareli Aquablades / Riptide: Aquablades damage and duration +50%; Riptide radius +25%.
- [MOD,AOE,FALLOFF,ELEMENTS,BUGFIX] Saxum mod set: Removed fall-off damage, range now 4/8/12m; set bonus fixed to deal Impact damage up to 30% of max health on lifted enemy death; fixed non-melee attacks proccing it.
- [BUGFIX,RELOAD,MOD] Reload Speed mods / Shedu: Fixed reload speed mods affecting Shedu ammo regeneration delay.

**2021-09-09, Hotfix 30.7.2**

- **R** [STATUS,FACTION] Sentients status immunity: Sentients can now take status effects (intentional), so their adaptation no longer requires only high crit weapons.

**2021-09-16, Hotfix 30.7.5**

- [STANCE,COMBO,STATUS] Butcher's Revelry (Ghoulsaw stance): Rictus' Wrath: guaranteed Slash on 2nd hit, 3rd hit multiplier 2 -> 3, 4th 3 -> 4. Rip n Ride: 2nd hit 1 -> 2, final 2 -> 3. Reciprocator: first hits 0.5 -> 1, 4th hit 1 -> 2, guaranteed Slash on 3rd hit of second attack, final hit 3 -> 4.

**2021-09-23, Hotfix 30.7.6**

- [STEELPATH,SCALING,BUGFIX] Steel Path non-mission units: Fixed units not part of a Steel Path mission (Teralysts, Lures, Vomvalysts) lacking proper level scaling.
- [HEADSHOT,BUGFIX] Weak spots (Sargas Ruk): Known issue: Clients deal 0 damage to weak spots after initially dealing some.

**2021-10-04, Update 30.8**

- [HEADSHOT,BUGFIX] Sargas Ruk weak spots: Fixed Clients dealing 0 damage to open weak spots after initial damage.
- [SCALING,BUGFIX] Eidolon Lures: Fixed Lures not having base level 30 in non-Steel Path missions.
- [WEAPON,BUGFIX,RELOAD] Tenet Tetra: Fixed semi-auto mode breaking with a negative magazine capacity Riven.

**2021-10-18, Hotfix 30.8.3**

- [MOD,BUGFIX] Coaction Drift / Toxin Resistance Aura: Fixed Coaction Drift having opposite effect and increasing Toxin damage taken.

**2021-11-11, Update 30.9**

- [SHIELDS] Tyl Regor: Shield now has a 2s regeneration delay (was instant).
- [ABILITY,CRIT] Trinity Champion's Blessing (augment): Gain Primary/Secondary critical chance for 12s per percent healed on allies, up to 350%.
- [ABILITY,FORMULA] Nyx Mind Control / Absorb: Mind Control gives target base +500% damage increase; Absorb range capped at 50m, additive weapon damage bonus now applies to equipped melee.
- [MOD,AOE] Galvanized Aptitude: Description clarified: bonus never applied to AoE damage (DE states this is intended).
- [BUGFIX,WEAPON,FIRERATE] Arcane Pistoleer: Fixed 1-bullet magazine weapons (Vectis, Exergis) bypassing the fire rate limit with max Pistoleer.
- [BUGFIX,WEAPON,RELOAD] Strun: Fixed reloading an extra bullet if 5 or more shots were fired.
- [BUGFIX,WEAPON] Cernos Prime: Fixed vertical spread shot doing 2x damage of horizontal spread shot.
- [BUGFIX,AOE,EXIMUS] Shock Eximus launcher self-damage: Fixed launcher weapons near a Shock Eximus causing self-damage.
- [BUGFIX,WEAPON] Glaive punch-through: Fixed Glaive punch-through on certain metal surfaces and being affected by projectile-attracting abilities.

**2021-12-15, Update 31.0**

- [ABILITY,ARMOR] Caliban passive (Adaptive Armor): Allies in Affinity range gain up to 50% resistance to damage types they are currently taking; does not stack additively with Adaptation.
- [ABILITY,ARMOR,SHIELDS] Caliban Fusion Strike: Reactive blast that strips armor and shields from enemies touching it.
- [WEAPON,COMBO] Venato: 50% increased Melee Combo Counter Chance when wielded by Caliban.
- [ABILITY,AOE] Harrow Prime ability: Radius growth now scales with Range; added non-scaling AoE around Harrow; increased charge rate (ability not named in note).
- [STEELPATH,SCALING,BUGFIX] Steel Path Hijack escort / Junction Specter: Fixed escort object and Junction Specter having normal level health in Steel Path.

**2021-12-17, Hotfix 31.0.3**

- [ABILITY,BUGFIX] Caliban Razor Gyre: Fixed max rank damage-per-second gain while charging being 10 instead of 100.
- [ABILITY,ARMOR,BUGFIX,AOE] Caliban Fusion Strike: Slightly larger radius; fixed it not stripping as much armor as claimed.

**2021-12-21, Hotfix 31.0.5**

- [WEAPON,RELOAD,BUGFIX] Harrow Prime / Knell: Fixed weapon passive (extra shot in magazine) not applying to Knell/Knell Prime.

**2022-01-12, Hotfix 31.0.8**

- [MOD,BUGFIX] Post-New War set mod: Fixed reduced damage while airborne set bonus not being applied.

**2022-02-09, Update 31.1**

- [ABILITY,CRIT] Frost augment: Frost gains 200% critical chance and 200% critical damage against frozen enemies.
- [ABILITY,ELEMENTS] Warframe augment (name not in note): Allies in range gain 75% bonus Elemental Damage for 30s.
- [ABILITY] Yareli Surging Blades (augment): Thrown Aquablade gains 10% damage per enemy hit by Aquablades; can build bonus from thrown hits.
- [MOD,STATUS] Amalgam Furax Body Count: Melee kills now apply a Blast proc and stagger.
- [MOD,STATUS,BUGFIX] Galvanized Mods: Fixed bonus damage per status not working on many projectile weapons (it read base damage from impact behaviour rather than projectile).

**2022-02-15, Hotfix 31.1.3**

- [MOD,MELEE,COMBO,BUGFIX] Condition Overload: Fixed damage bonus being numerically inconsistent across melee weapons whose swings deal different damage via combos.

**2022-02-17, Hotfix 31.1.5**

- [MOD,SLAM] Post-New War slam set mod: Description changed to 100% Slam Attack Damage (clarification).
- [ABILITY,BUGFIX] Baruuk Reactive Storm (augment): Fixed it dealing astronomically large damage that eventually stopped damage entirely.

**2022-02-17, Hotfix 31.1.6**

- [MOD,MULTISHOT,BUGFIX] Galvanized Aptitude / Shot: Fixed multishot weapons (shotguns, beams) getting the total per-status damage bonus added to each projectile, inflating damage.

**2022-02-23, Hotfix 31.1.7**

- [MOD,BUGFIX] Galvanized Aptitude / Kuva weapons: Fixed Kuva weapons' innate damage bonus not applying to Galvanized Aptitude bonus damage.
- [MOD,BUGFIX] Sniper Ammo Mutation: Fixed not mutating rifle ammo at described rate (rank 0 should give 1 sniper ammo per pickup).

**2022-03-16, Update 31.2**

- [MOD,RELOAD,HEADSHOT] Combat Reload (Tigris augment): On headshot kill (or 5+ pellets hitting head) +120% reload speed for 3s at max.
- [MOD,WEAPON] Range Advantage (Akjagara augment): +300% damage if no enemies within 10m at max.
- [ABILITY] Garuda passive: Kills (incl. assists) add 5% damage up to 100%, draining 1% every 2s (kills stall drain 5s).
- [ABILITY] Garuda Dread Mirror / Bloodletting / Seeking Talons: Dread Mirror projectile damage scaling doubled; Bloodletting clears status procs on cast; Seeking Talons base damage 150 -> 300 at max, slightly shorter charge.
- [ABILITY,CRIT] Ash Smoke Shadow (augment): Added +150% critical chance while in stealth.
- [ABILITY] Atlas Titanic Rumbler (augment): Rumbler damage 300% -> 400%, range +300% to hit multiple enemies.
- [ABILITY,MELEE,COMBO] Excalibur Furious Javelin / Surging Dash (augments): Furious Javelin melee damage per hit 10% -> 15% at max rank; Surging Dash combo gain doubled.
- [ABILITY] Harrow Warding Thurible / Tribunal (augments): Thurible allies' damage taken -40% -> -50% (energy on damage 0.5 -> 1); Tribunal allies proc 100% (was 50%) of effects.
- [ABILITY] Chroma Guided Effigy / Inaros augments: Effigy damage doubled (2000/s before); Inaros Desiccation's Curse 75% -> 100% chance, Sand Shadow damage doubled; Elemental Sandstorm status chance 50% -> 100%, range +50%.
- [ABILITY,BUGFIX] Atlas Rumblers / Inaros Sandstorm: Fixed Rumbler punch damage ignoring Power Strength; fixed Sandstorm not using Kuva/Tenet bonus damage type; Nira set bonus wrongly applied to normal melee instead of only slams; Kuva/Tenet innate bonus not applying to Galvanized Aptitude.

**2022-03-28, Update 31.3**

- [WEAPON,CRIT,ABILITY] Garuda Prime Talons: Talons have increased base damage and critical chance (no numbers given).

**2022-03-29, Hotfix 31.3.1**

- [ABILITY,BUGFIX] Nova Null Stars damage reduction: Fixed reaching 95-100% damage reduction via Nira's Hatred + Helminth duration; back to 90% max.

**2022-04-27, Update 31.5**

- **R** [INCARNON,WEAPON] Incarnon weapons (Laetum, Phenmor, Praedos): New Incarnon system: transmutation form charged by weapon-specific tasks (e.g. headshots), plus 4 further evolution slots of 3 swappable upgrades each.
- [ARCANE,CRIT] Cascadia Overcharge / Cascadia Accuracy: Overcharge: +300% crit chance while Overshields active (secondary). Accuracy: +300% crit chance on headshots for 4s after rolling.
- [ARCANE,STATUS] Cascadia Empowered: On status effect deals extra +750 damage of the status' damage type (secondary arcane).
- [ARCANE,RELOAD] Fractalized Reset / other new arcanes: Fractalized Reset: +240% reload speed for 5s on ability cast; Eternal Eradicate: +60% Amp damage for 8s on operator ability; Molt Efficiency/Vigor are duration/strength buffs.
- [ABILITY,CRIT,DOT] Gyre passive/abilities: Passive: abilities have 10% chance to crit per electrical status on enemy; Rotorswell crit chains discharge; crit buffs apply only to her own abilities.
- [WEAPON] New weapons Alternox and Aeolak: Alternox: electric orbs primary, sticky pulsing alt fire, small multishot for Gyre; Aeolak: radiation rifle with explosive alt fire.
- [ABILITY,ARMOR,SHIELDS] Operator Focus abilities (Madurai, Unairu, Zenurik, Naramon): Examples: Void Strike +10% damage per % energy consumed; Contamination Wave 50% vulnerability; Caustic Strike strips 100% armor in 8m; Temporal Shot +100% headshot damage on Temporal Drag; Amp Spike +100% Amp damage; Phoenix Talons +30%.
- **R** [EXIMUS,OVERGUARD,FORMULA] Overguard (Eximus Reborn): Eximus gain Overguard, an extra health pool above health/shields that must be removed first; immune to CC, radiation procs, max 4 Cold procs, very weak to Void; does not regenerate; same amount for all Eximus, scales by level.
- **R** [EXIMUS,SCALING,ARMOR,HEALTH,SHIELDS] Eximus health/shield/armor scaling: Eximus health, shields and armor scale faster at high levels then flatten; low-armor enemies boosted more; per-type resistances replaced by Overguard.
- [EXIMUS,OVERGUARD] Ancient Healer / Banshee Silence / Hounds: Ancient Healers grant allies Overguard worth 9x their health (no stack with Eximus Overguard); Silence disables Eximus abilities; Hound copied Eximus ability strips 50% of Overguard.
- [EXIMUS,FACTION] Guardian Eximus: 3 rotating shields fully block damage and immune to punch through, high AoE resistance; allies in range get the generic 90% damage reduction (not VIPs, no stacking).
- [EXIMUS,STATUS,ELEMENTS] Eximus types reworked: Blitz Blast chain attack; Arson stronger damage plus forced Heat status; Shock orbs no longer apply Electric status; leech zones for Energy/Health.
- [AOE,FALLOFF] Enemy grenades: Grenades no longer ignore cover (no punch through behind cover) and have reduced damage radius.
- [ARMOR,ABILITY] Armor strip on CC-immune enemies: Banshee Sonic Boom, Xaku Gaze, Ember Fire Blast can now armor strip enemies not affected by CC.
- [BUGFIX,DOT,STATUS] Slash status timing: Fixed Slash damage slowing over time when the Host is not looking at enemies; fixed rare cases of status doing unintended critical damage.
- [BUGFIX,MOD] Magus Destruct / Atlas Titanic Rumbler: Magus Destruct was increasing Puncture resistance instead of decreasing; Titanic Rumbler now multiplies damage by 400% as described; Combat Reload and Range Advantage fixed for Clients.
- [BUGFIX,HEADSHOT] Corrupted Lancer hitbox: Fixed Corrupted Lancers using the Grineer Lancer hitbox, making side/back headshots impossible.
- [BUGFIX,COMBO,WEAPON] Projectile sniper combo counting: Lanka and Komorex now count every bullet for shot-combo like hitscan snipers, regardless of whether the bullet damages.
- [BUGFIX,WEAPON] Torid / Pox: Added missing Embed Damage Radius and Embed Time stats.

**2022-04-27, Hotfix 31.5.1**

- [WEAPON,FALLOFF] Alternox: Added missing falloff stat: 60% falloff on alt fire radial attack.

**2022-05-02, Hotfix 31.5.4**

- [HEALTH,ARMOR,SHIELDS] Operator base stats: Health 250 -> 350, armor 25 -> 75, added 350 base shields with shield gating.
- [ARCANE,ARMOR,HEALTH] Enduring Tides / Magus Vigor / Magus Husk: Enduring Tides +200% armor as a stacking (not multiplicative) modifier; Magus Vigor +600 health; Magus Husk +250 armor.
- [ABILITY,SHIELDS,BUGFIX] Unairu Magnetic Flare: Fixed it fully stripping Profit-Taker shields in one cast.

**2022-05-03, Hotfix 31.5.5**

- [MOD,BUGFIX] Range Advantage: Fixed requirement being 15m instead of 10m and bonus 250% instead of 300% at max.
- [ABILITY,BUGFIX] Garuda Dread Mirror: Fixed charging consuming energy without increasing blood ball damage.
- [INCARNON,BUGFIX] Laetum Incarnon / Synth Charge: Fixed Synth Charge effects applying 200% for the full Incarnon duration when transmuting with one bullet left.

**2022-05-04, Hotfix 31.5.6**

- [EXIMUS,SCALING] Eximus spawn cap: Added simultaneous Eximus cap in endless missions: 2 solo, 2/3/4 for 2/3/4 players.
- [ARCANE,CRIT,BUGFIX] Cascadia Overcharge: Fixed crit chance buff applying to all weapons instead of only the Secondary.

**2022-05-06, Hotfix 31.5.7**

- **R** [INCARNON,CRIT,STATUS,BUGFIX] Incarnon Evolutions crit/status: Fixed crit and status chance evolution bonuses not being additive, so only a fraction was applied (e.g. Phenmor +10% crit/+10 status).
- [INCARNON,BUGFIX] Laetum Overwhelming Attrition: Fixed perk (+400% damage on hit that neither crits nor procs) triggering from status DoT ticks.
- [ARCANE,CRIT] Cascadia Overcharge ranks: Rank 4 and 5 bonuses were identical; max remains 300%, unranked now 50%.
- [EXIMUS,SCALING] Sortie Survival Eximus cap: Eximus cap in Sortie Survival raised to 5 simultaneous, not scaled by squad size.

**2022-05-11, Hotfix 31.5.8**

- [EXIMUS,OVERGUARD,BUGFIX] Equinox Maim / Aero set vs Overguard: Fixed Maim chain-staggering Overguard Eximus and Aero set sleeping ability-immune enemies.

**2022-06-09, Update 31.6**

- [INCARNON] Laetum Overwhelming Attrition: Evolution duration 20s -> 10s to encourage build diversity.
- [INCARNON,BUGFIX] Laetum / Phenmor Incarnon: Fixed headshots not counting for charge; fixed Overwhelming Attrition for Clients (multishot crit/status invalidating group) and Devouring Attrition (50% chance 2000% on non-crits) not working for Clients.
- [ARCANE,CRIT,STATUS] New arcanes (Zariman follow-up): Examples: On Energy Depleted +180% crit chance for 8s; On Heat Status +12% damage for 10s stacking up to 480%; On Kill +0.24% Ability Strength stacking 250x.
- [HEADSHOT,ARCANE] Temporal Drag / Temporal Shot: Temporal Shot bonus now folded into one headshot damage number; bonus can be triggered by another player's Temporal Drag.
- **R** [EXIMUS,OVERGUARD,HEALTH,SHIELDS] Overguard rebalance: Eximus Overguard reduced by 50% with that amount moved to Health; Shield scaling multiplier +50%; Nox helmets destructible (removes Overguard).
- **R** [OVERGUARD,STATUS,BUGFIX] Overguard vs Viral / Lifesteal: Overguard no longer takes Viral status damage or counts as Health; Lifesteal now works on damage dealt to Overguard.
- [EXIMUS,SCALING] Eximus level: Eximus no longer spawn above mission level.
- **R** [STATUS,ELEMENTS,FORMULA] Magnetic proc energy drain: Magnetic proc energy drain per tick 50 -> 20 (default proc drain 250 -> 100) game-wide.
- [FACTION,ARMOR,HEALTH] Kuva Trokarian: Added Overguard (less than Eximus), slightly more Void damage, armor 250 -> 300, health 450 -> 500.
- **R** [ARCANE,FORMULA] Arcane rank scaling rework: Older arcanes now scale only one stat with rank; chance and duration are at max-rank value even unranked (e.g. Arcane Fury unranked 10% chance/3s -> 60% chance/18s with +30% damage at rank 0, +180% at max).
- [ARCANE,CRIT,FIRERATE] Warframe arcanes (Acceleration, Avenger, Fury, Momentum, etc.): Chances and durations raised to max values, e.g. Acceleration 5% -> 30% chance 2s -> 9s; Avenger 4% -> 21%; Precision/Consequence/Ultimatum now guaranteed (100%) on trigger; Rage 3% -> 15% for 24s.
- [ARCANE,STATUS,CRIT] Operator arcanes: Chances and durations raised, e.g. +15/60% status chance on headshot 10% -> 40% for 12s; +15/60% crit chance 10% -> 40%; crit damage 5% -> 20%; fire rate on kill 15% -> 60%.
- [ARCANE,ELEMENTS,AOE] Residual arcanes (kitgun): Heat 20 -> 80 damage in 10m (was 2.5m); Cold 10 -> 40/s; Electricity 50 -> 200 in 10m; Toxin 10 -> 40/s; buff radius 9m and 20% chance to proc status on all damage instances.
- [ARCANE,MELEE,STATUS] Zaw arcanes: Status-triggered weapon damage chance 5% -> 50% (50/200% weapon damage in 6m, was 3m); finisher lifesteal chance 13% -> 50%.
- [ABILITY,AOE] Garuda Dread Mirror: Now blocks all radial damage in front of it and grants stagger/knockdown immunity.
- [SHIELDS,FACTION] Corpus/Narmer shield recharge delay: Shield recharge delay slightly increased on most Corpus and Narmer enemies (no numbers).
- [MULTISHOT,BUGFIX] Multishot projectile count: Fixed multishot spawning the wrong number of projectiles in some cases.
- [MOD,BUGFIX] Galvanized mods on Exalted weapons: Fixed Clients stacking effects of certain mods (notably Galvanized) when Exalted weapons were recast back to back.
- [HEAVY,WEAPON,BUGFIX] Gunblade heavy wind-up: Fixed intended heavy attack wind-up time not applying to Gunblades when spammed.

**2022-06-15, Hotfix 31.6.2**

- [INCARNON,BUGFIX] Felarx Incarnon: Fixed Felarx in Incarnon mode generating charge from its shots.

**2022-07-14, Hotfix 31.6.4**

- [MOD,CRIT,WEAPON] Critical Precision (Tiberon) / Vile Discharge (Embolist): Tiberon burst-only: headshots add +10% crit chance up to 500%, missing all shots removes up to 100%. Embolist: accumulates damage up to 30,000, alt fire launches it as explosive sac.
- [WEAPON,RELOAD,HEAVY] Hystrix / Dual Keres with Khora: Hystrix 8% chance to instantly reload on headshots with Khora; Dual Keres 20% heavy attack efficiency with Khora.
- [FACTION,OVERGUARD] Kuva Trokarian CC: Kuva Trokarians now susceptible to CC abilities once Overguard is removed.
- [INCARNON,BUGFIX] Phenmor Evolution IV: Fixed 50% more charge on headshots perk; charging now takes 12 hits without perk, 8 with.
- **R** [MOD,ARCANE,BUGFIX] Galvanized Scope/Crosshair stacks: Fixed stackable buffs being removed all at once when the first stack expires; also fixed arcanes with decaying stacks losing all bonus on one expiry.
- [ARCANE,COMPANION,BUGFIX] Cascadia Empowered: Fixed buffs applying to Companion or Sentinel weapons.

**2022-09-07, Update 32.0**

- [MOD,ABILITY,STATUS,ELEMENTS] Archon Warframe mods: Continuity +55% duration and Toxin abilities add Corrosive; Stretch +45% range; Vitality +440% health and Heat ability status applied twice; Flow +275% energy; Intensify +30% ability strength.
- [SCALING,TAU] Archon Hunt scaling / Archon Shards: Archon Hunt enemies +50% health and shields per squad member; Archon Shards give permanent additive stats; Tauforged shards x1.5.
- [ABILITY,CRIT,WEAPON] Styanax and Slaytra: Styanax critical chance rises with shield strength and doubles for spearguns; Slaytra doubles bleed duration from Slash.
- [ABILITY,MELEE,STATUS,COMBO] Excalibur Slash Dash / Radial Javelin: Slash Dash damage now 100% Slash with guaranteed Slash status; Radial Javelin gets guaranteed Slash status.
- [ABILITY,ELEMENTS,RELOAD] Volt rework bits: Passive electricity damage per meter traveled 5 -> 10 and applies to Shock on bounces; Speed reload buff 17.5% -> 25%.
- [ABILITY] Mag Magnetize / Polarize: Charged Magnetize adds +500 damage per absorbed shard, unified ranges (15m explosion, 4m bubble); Polarize shards orbit and apply Slash or Puncture.
- [ABILITY,COMPANION] Wukong Celestial Twin / Primal Fury: Twin damage halved but marking still gives 3x damage; shares ammo pool; Primal Fury stance reworked with larger combo multipliers.
- [ABILITY] Mesa Ballistic Battery / Revenant Mesmer Skin: Battery max stored damage 1.6k -> 5k; Mesmer Skin grants 1s invulnerability after a charge is consumed.
- [ABILITY,CRIT,STATUS] Mesa Ballistic Bullseye (augment): Was +100% status chance bonus on shot; now +50% Final Critical Chance based on charge.
- [ABILITY,ELEMENTS,AOE] Nezha / Nidus / Nova augments: Pyroclastic Flow accumulates 150% -> 250% of damage and forces Heat status; Larva Burst 300 -> 600 Toxin, 5m -> 8m; Neutron Star 120 Blast -> 240 Heat, 8m -> 16m.
- [ABILITY,STATUS,ARMOR] Rhino / Oberon augments: Piercing Roar now 10 Puncture stacks, range +40%; Hallowed Reckoning 150 -> 300 dmg/s, 2m -> 3m, armor bonus unchanged 250.
- **R** [ARMOR,FORMULA,ABILITY] Armor stripping abilities: All armor-stripping abilities now take percent of TOTAL armor instead of current armor (50% strip: 50% then 0%), buffed Frost Avalanche 40 -> 60% permanent, Nekros Terrify 20 -> 60%, Oberon Reckoning 30 -> 50%, Mag Fracturing Crush 50 -> 75% permanent, Trinity Abating Link 45 -> 60%.
- **R** [HEADSHOT,FORMULA,AOE] Headshot multiplier / AoE headshots: Base headshot damage multiplier 2x -> 3x; radial damage no longer gets extra headshot damage or triggers headshot conditions.
- [AOE,WEAPON,MOD] AoE ammo changes: Ammo pickups reduced for AoE weapons (override values), drop frequency halved but pickup values doubled, Eximus drop guaranteed ammo; Fulmin alt fire ammo 10 -> 15, Bubonico 3 -> 9, Tenet Tetra damage based on ammo in mag.
- [MOD,ARCANE,MULTISHOT] Ammo mods/arcanes: Ammo Mutation mods convert to 50% of pickup; Merciless loses +100% ammo max; Vigilante Supplies converts to 30%; Mirage Legerdemain mines damage 500 -> 1000.
- [MOD,AOE] Primed Firestorm / Fulmination / Furax Body Count: Primed Firestorm and Fulmination radius 66% -> 44%; Amalgam Furax Body Count loses +20% blast radius for +45% secondary fire rate; Tactical Pump reload 30% -> 60%.
- [MOD,ARCANE] Holster speed mods/arcanes: Holster speed removed from several mods and Primary/Secondary Dexterity (+60% holster); one mod loses +165% damage 100% holster bonus, slide buff 15% -> 30%, another gains +60% damage 3s on equip.
- [OVERGUARD,BUGFIX,MOD] Overguard lifesteal fixes: Fixed Hema, Hirudo, Gauss, Protea, Zephyr augment and Garuda augment not counting damage to Overguard; fixed Frost Avalanche not stripping armor while Overguard active.
- [INCARNON,WEAPON] Felarx Incarnon form: Damage in Incarnon form 600 -> 700.
- [BUGFIX,ARCANE,ELEMENTS] Amp arcanes / Void Sling arcanes: Fixed two single-type Amp arcanes not dealing Void damage; fixed On Void Sling arcanes applying multiple times; fixed Thrax spectral forms respawning with wrong health.
- [BUGFIX,COMBO,MELEE] Xoris combo buffs: Fixed Xoris shedding combo-stack buffs (Blood Rush/Weeping Wounds) like a heavy attack when chaining throws.

**2022-09-07, Hotfix 32.0.1**

- [FACTION,STATUS,BUGFIX] Archon Boreal / Deacons: Added decay on Boreal invulnerability scaling and Overguard on its AoE; fixed Deacons being status immune.

**2022-09-08, Hotfix 32.0.2**

- [WEAPON,AOE] Battery weapons ammo regen: Reverted 32.0 nerfs: Basmu 42/s, Bubonico 9/s and alt ammo 3, Flux Rifle 40/s, Fulmin 30/s and alt 10, Shedu 28/s, Cycron and Tenet Cycron 40/s.
- [STATUS,FACTION] Archon invulnerability: Added full status immunity to abilities granting Archons invulnerability; fixed Archon Boreal's Shard taking reduced instead of increased damage.

**2022-09-16, Hotfix 32.0.6**

- [STATUS,WEAPON,BUGFIX] Hespar: Fixed the neutral attack triggering many unintended status effects

**2022-09-28, Hotfix 32.0.7**

- [ARCANE,CRIT,BUGFIX] Crimson Archon Shard (melee crit damage): Melee Crit Damage shard buff was wrongly raising crit damage on all weapon types; now melee only
- [ABILITY,STEELPATH,SHIELDS,BUGFIX] Nyx Psychic Bolts: Fixed Psychic Bolts at 125%+ Ability Strength not removing all shields from Steel Path enemies
- [ABILITY,ARCANE,BUGFIX] Ember Fire Blast / Archon Vitality: Fixed Fire Blast shockwave not proccing Archon Vitality's double Heat damage bonus
- [ABILITY,ELEMENTS,BUGFIX] Chroma Elemental Ward (Cold): Fixed Cold ward giving a big damage multiplier to bullets hitting absorb/redirect volumes (Xaku Whisper, Mag Magnetize); only reflected bullets should get it
- [ABILITY,WEAPON,FIRERATE,BUGFIX] Mirage Hall of Mirrors / Felarx Mounting Momentum: Clone shell reloads counted toward Mounting Momentum III (+10% fire rate per shell), making the buff 5x too strong; fixed
- [MOD,BUGFIX] Shotgun Scavenger / Sniper Scavenger: Fixed the mods not increasing ammo pickup amounts for shotguns and snipers
- [WEAPON,AOE,BUGFIX] Torid, Mutalist Cernos, Pox: Fixed radial attacks dealing no damage

**2022-10-05, Hotfix 32.0.9**

- [ABILITY,AOE,MOD] Nova Neutron Star augment: Explosion radius 16m -> 8m; added line-of-sight requirement (ignored for first 5m) after augment overperformed with Heat/Archon Vitality
- [ABILITY,ELEMENTS,ARCANE,BUGFIX] Mag Shards / Residual arcanes: Fixed weapon damage types applying to Shards inside Residual Arcane zones; Shards should only deal Slash
- [WEAPON,STATUS,BUGFIX] Slaytra: Fixed Slash procs not lasting twice as long as normal (12 s) as described

**2022-10-12, Hotfix 32.0.12**

- [ABILITY,MOD] Chroma Toxin Ward / Gauss Redline: Holster speed increase replaced: Toxin Ward now gives a damage buff on weapon swap; Redline gives cast speed instead (after the global holster speed buff)
- [ARCANE,ABILITY,BUGFIX] Theorem Demulcent: Fixed its weapon damage buff wrongly applying to Wisp Breach Surge, Baruuk Desolate Hands, Ember Fireball; should only boost weapon damage
- [ABILITY,MOD,BUGFIX] Protea Grenade Fan: Fixed thrown grenades ignoring equipped mod stats in some cases

**2022-10-14, Hotfix 32.0.13**

- [WEAPON,BUGFIX] Panthera: Fixed primary fire punch-through passing through environment but not enemies

**2022-11-02, Update 32.1**

- [ABILITY,SHIELDS,ARMOR,STEELPATH,BUGFIX] Archon Hunt enemy defense buffs / Nyx Psychic Bolts: Archon Hunt enemies applied defense buffs differently from Sorties so Psychic Bolts did not strip 100% shields/armor; fixed
- [WEAPON,FIRERATE,MOD,BUGFIX] Felarx Evolution III perks: Fixed Dual-Mode Chamber and Mounting Momentum perks not working
- [MOD,WEAPON,BUGFIX] Titania Razorwing / magazine mods: Fixed magazine capacity from mods reverting when toggling Razorwing
- [ARCANE,DOT,BUGFIX] Archon Flow / Residual Malodor / Live Wire: Fixed rare case where Residual Malodor on Kitguns and Live Wire Parazon mod damage could trigger Archon Flow
- [WEAPON,MULTISHOT,AOE,BUGFIX] Kompressa: Fixed additional bubbles (after first 4) not exploding with radial damage when modded with Multishot

**2022-11-08, Hotfix 32.1.3**

- [WEAPON,BUGFIX] Corinth: Fixed alt-fire using 3 rounds per shot instead of 1

**2022-11-09, Hotfix 32.1.4**

- [ARCANE,STATUS,CRIT,BUGFIX] Crimson Archon Shard (Primary status / Secondary crit): Fixed +25% (+37.5%) Primary Status Chance and Secondary Crit Chance shards applying to all weapons instead of only Primary/Secondary

**2022-11-30, Update 32.2**

- [ARCANE,CRIT,MULTISHOT,STATUS] Primary Frostbite: New arcane: on Cold proc +3% Crit Damage and +2.25% Multishot for 12s, stacks to 40x (rank 5)
- [ARCANE,MULTISHOT,RELOAD,STATUS] Conjunction Voltage: New arcane: on Electricity proc +1.5% Reload Speed and +3% Multishot for 12s, stacks to 40x (rank 5)
- [ARCANE,MOD] Arcane Rise: New arcane: on reload 60% chance for +150% damage to Primary weapons for 24s (rank 5)
- [MOD,RELOAD] Metamorphic Magazine / Eximus Advantage: New Gorgon aug: +90% magazine and max ammo; Zylok Eximus Advantage: Eximus headshots give +600% secondary damage for 10s
- [ABILITY,ARMOR,SHIELDS,HEALTH] Grendel Feast / Passive / Gourmand: Passive armor per enemy in Gut 50 -> 250; Feast armor reduction replaced by 2% of shields+health over time, 25m radius, cap 5 enemies (was 40); Gourmand +150 armor per enemy up to 400
- [ABILITY,ARMOR,FORMULA] Grendel Pulverize: Now 50% armor reduction; enemy level multiplier removed; Impact = (base + enemies stored (max 10) x 350) x (1 + Ability Strength)
- [ABILITY,ARMOR,STATUS,DOT] Grendel Regurgitate: Guaranteed Toxin proc, 75% armor reduction, Toxin radius 5m -> 6m, Toxin damage multiplier now based on enemy health % instead of level
- [ABILITY,ELEMENTS,STATUS] Grendel Nourish: Rework: single cast grants 2x energy, Viral radial damage (12m, 100% Viral status) when enemies attack, and Viral damage to weapons
- [ABILITY,FORMULA] Yareli Sea Snares: Captured enemies take 200% damage vulnerability from other sources (like Nezha Chakram); seek radius 4m -> 10m
- [ABILITY,CRIT] Yareli passive: Critical Flow buff now lasts 1s after she stops moving
- [ABILITY,MOD] Beguiling Lantern (Titania augment): 100% damage bonus on attracted enemies now applies to all weapons (was melee only) and scales with Ability Strength
- [ABILITY,ELEMENTS,MOD] Shocking Speed (Volt augment): Electricity damage 175 -> 300; radius 3m exposed and scales with range
- [ABILITY,CRIT,MOD] Critical Surge (Wisp Reservoirs augment): Crit bonus per meter now applies to all Primary weapons (was Sniper only); max Crit Chance 350% -> 250%
- [ABILITY,MOD] Airburst Rounds (Zephyr augment): Secondary damage per enemy hit 25% -> 40% (max still 500%)
- [WEAPON,FIRERATE] Tiberon Prime: Fire rate 6 -> 5; semi-auto crit chance 30% -> 42%; damage 46 -> 48
- [WEAPON,FIRERATE] Komorex: Fire rate 6 -> 5; damage 87 -> 97; radial damage 33 -> 53
- [WEAPON,FIRERATE] Latron Wraith: Fire rate 5.42 -> 5; damage 60 -> 62
- [WEAPON,FIRERATE] Burston Prime: Fire rate 7.83 -> 5; damage 36 -> 46
- [WEAPON,FIRERATE] Akjagara / Akjagara Prime: Akjagara fire rate 8.3 -> 5, damage 30 -> 36; Prime damage 36 -> 38 with no fire rate change
- [WEAPON,FIRERATE,RELOAD] Akbolto / Telos Akbolto / Akbolto Prime: Akbolto fire rate 10 -> 4.5, dmg 40 -> 64; Telos 10 -> 5, dmg 47 -> 70, reload 2.6 -> 2; Prime 7 -> 5, dmg 32 -> 44
- [WEAPON,FIRERATE,RELOAD] Vasto Prime / Akvasto / Akvasto Prime: Vasto Prime fire rate 5 -> 2.5, dmg 66 -> 110; Akvasto 8.67 -> 3.3, dmg 58 -> 98, reload 2 -> 1.6; Akvasto Prime 6.33 -> 3.3, dmg 66 -> 110
- [WEAPON,FIRERATE,RELOAD] Akbronco: Fire rate 8.33 -> 5; damage 40 -> 42; reload 2.6 -> 2
- [WEAPON,FIRERATE] Lato / Lato Prime / Aklato: Lato fire rate 6.67 -> 4.5, dmg 30 -> 40; Lato Prime 6.67 -> 5, dmg 48 -> 60; Aklato 7.5 -> 5, dmg 30 -> 40
- [WEAPON,FIRERATE] Bolto / Acrid: Bolto fire rate 6.67 -> 3.33, dmg 40 -> 64; Acrid 6.67 -> 5, dmg 35 -> 43 (also raises innate Toxin)
- [WEAPON,FIRERATE,RELOAD] Magnus / Akmagnus / Magnus Prime: Fire rate reduced (5.83 -> 4.3, 6.17 -> 5, 5.83 -> 5), damage 76 -> 98 on all; reload slower (1.4 -> 1.8, 2.4 -> 3.2, 1.2 -> 1.6)
- [WEAPON,FIRERATE] Kuva Brakk: Fire rate 5.83 -> 5; damage 13x10 -> 15x10
- [EXIMUS,HEALTH] Eximus base health: Eximus base health raised roughly 30% (overguard unchanged); Mercy kill health threshold 40% -> 80%; spawn chance +20%
- [ABILITY,STATUS] Trinity Well of Life: Allies in range are protected from status effects; blocked status hits the trapped enemy for 10% health
- [STATUS,DOT,BUGFIX] Conclave Electricity/Gas status (also general): Fixed Electricity procs reprocing repeatedly and Gas using non-Conclave duration; Lacera slam damage type fixed (Conclave)
- [ARCANE,ABILITY] Exodia Force / Toxic Lash: Exodia Force no longer triggers Saryn Toxic Lash (performance)
- [HEAVY,MELEE,BUGFIX] Heavy attack effects: Fixed performing a Heavy Attack turning other active melee effects into Heavy Attacks
- [WEAPON,COMBO,BUGFIX] Wolf Sledge: Fixed heavy attack/throw not consuming combo counter; combo counter stuck after mid-flight detonation
- [WEAPON,DOT,BUGFIX] Alt-fire charge weapons (Sepulcrum): Fixed charge-for-alt-fire weapons not gaining charges from DoT kills (headshot-charge weapons still ignore DoT kills)
- [WEAPON,HEADSHOT,BUGFIX] Modular Amps (Shraksun Scaffold): Fixed headshots on Eidolons doing less damage than body hits
- [WEAPON,MULTISHOT,AOE,BUGFIX] Kompressa: Fixed bubbles exploding abruptly after firing with multishot mods

**2022-11-30, Hotfix 32.2.1**

- [WEAPON,BUGFIX] Battacor alt-fire, Mausolon, Trumna: Fixed causing self damage instead of self stagger (broader self-damage changes later)

**2022-12-01, Hotfix 32.2.3**

- [WEAPON,BUGFIX] Perigale (Voruna): Fixed Max Ammo rising beyond intended when headshots trigger ammo increase; Voruna cap is 48

**2022-12-07, Hotfix 32.2.4**

- [ABILITY,CRIT] Voruna Ulfrun's Descent: Added +20% crit chance and 1.5x crit damage; each kill +5% crit chance and +0.5x crit damage; Shroud of Dynar crit damage buffs now apply
- [WEAPON,HEADSHOT] Perigale Gale Force: Gale Force now also triggers on headshot kills (previously 4 non-lethal headshots in a burst)
- [ABILITY,ARMOR,EXIMUS,BUGFIX] Nekros Terrify: Fixed 100% armor reduction not working on Eximus in Elite Sanctuary Onslaught
- [OVERGUARD,BUGFIX] Overguard damage: Fixed a rare case of inconsistent damage dealt to Overguard

**2022-12-14, Hotfix 32.2.5**

- [HEADSHOT,FORMULA,BUGFIX] Boss weak points (Sargas Ruk, Vay Hek, etc.): Temporary workaround so single-target weapons can damage weak spots (Vay Hek takes damage everywhere; punch-through can hit opposite-side weak points); reverted in 32.3
- [ABILITY,MOD,BUGFIX] Garuda Blood Forge augment: Battery weapons now get ammo charged to full instantly on Bloodletting cast

**2023-01-18, Hotfix 32.2.10**

- [ABILITY,CRIT] Voruna Shroud of Dynar: Buff now granted for 3s on leaving invisibility in any way, not only after a melee hit

**2023-02-15, Update 32.3**

- **R** [STATUS,FORMULA] Cold status: Max stacks reduced from 10 to 8 (later raised to 9 in 33.6)
- [ARCANE,STATUS] Secondary Encumber: New arcane: on status +24% chance to trigger a second random status
- [ARCANE,CRIT] Secondary Kinship / Primary Plated Round: Kinship: +20% crit chance per ally buff (rank 5); Plated Round: increased damage per loaded round based on max magazine, 10s
- [MOD,ABILITY,BUGFIX] Synth Charge: Fixed bonus on final shot applying to whole magazine for Tenet Plinx and Azima alt-fire; now final shot only
- [ABILITY,FORMULA,BUGFIX] Wisp Breach Surge: Multiplier now applied before the 5m cap (adds 100 x multiplier x strength) to stop billions-damage bug
- [MOD,ABILITY] Shade Ambush augment / Merulina: Shade Ambush weapon damage bonus 120% -> 240% for 3s; Merulina damage reduction raised to 90%
- [ABILITY,STATUS] Valkyr Prolonged Paralysis: Stun now causes knockdown instead of standing stun (for grounded finishers)
- [HEADSHOT,FORMULA,BUGFIX] Boss weak points / punch-through: Reverts 32.2.5 workaround: single-target weapons again can hit weak spots properly; punch-through no longer hits opposite-side weak points
- [FORMULA,BUGFIX] Negative damage values (Rivens): Fixed negative damage riven values (e.g. -50.6% impact) doing massive damage in Archon fights
- [ARCANE,STATUS,BUGFIX] On Status Effect arcanes: Now trigger even when the ability or attack does 0 damage
- [ELEMENTS,BUGFIX] Venari elemental mods: Fixed elemental mods not combining correctly for Venari
- [MOD,FACTION,BUGFIX] Rhino Roar / faction mods: Fixed Roar and faction damage mods not working while riding K-Drive or Merulina
- [WEAPON,AOE,BUGFIX] Tenet Ferrox / Opticor: Fixed primary explosions not damaging enemies right next to the target (within 4m / 6m)
- [WEAPON,STATUS,BUGFIX] Javlok: Fixed guaranteed Impact proc from alt-fire not applying to the directly hit enemy
- [ABILITY,ARMOR,BUGFIX] Ash Seeking Shuriken augment: Fixed out-of-sight targets not having armor stripped
- [MOD,CRIT,BUGFIX] Gladiator set on Garuda Prime: Fixed set crit chance bonus not applying to Prime Talons
- [COMBO,MELEE,BUGFIX] Stropha: Fixed not adding to combo counter against ragdolling enemies
- [OVERGUARD,STATUS,BUGFIX] Parazon Mercy Kill / Impact procs: Mercy kill threshold UI showed over Overguard (UI note, mercy kills impossible with Overguard)
- [ARCANE,FIRERATE,BUGFIX] Felarx Mounting Momentum: Fixed buff dissipating or triggering when reloading the Secondary

**2023-02-16, Hotfix 32.3.2**

- [MOD,STATUS] Augur Seeker: Missed note: Status Duration on Augur mods raised from 30% to 90% (shipped early in 32.3)
- [ABILITY,BUGFIX] Ash Shurikens: Fixed shurikens losing all punch through

**2023-02-17, Hotfix 32.3.3**

- [WEAPON,CRIT,BUGFIX] Strun Wraith: Crit chance accidentally raised to 38% returned to the prior 18%

**2023-02-23, Hotfix 32.3.4**

- [ABILITY,CRIT,BUGFIX] Citrine Crystallize: Fixed unreliable crystal hit detection and Convectrix not triggering its bonus crit damage

**2023-03-15, Hotfix 32.3.6**

- [MOD,ABILITY] Shade Prime Ambush: Weapon damage bonus 120% -> 240% for 3s after leaving invisibility
- [ABILITY,BUGFIX] Chroma Spectral Scream / Vex Armor: Fixed Spectral Scream not benefiting from Vex Armor damage buff
- [ABILITY,MOD,BUGFIX] Oberon Hallowed Reckoning: Fixed duration 7s instead of intended 10s and not scaling with mods
- [MOD,MULTISHOT,BUGFIX] Metamorphic Magazine (Gorgon): Fixed petrify not triggering for Clients with multishot (needed 20 shots regardless of hits per shot)

**2023-04-26, Update 33.0**

- [MOD,FORMULA] Drifter Decrees (Duviri): Many new Decree damage buffs (e.g. Vicious Barb doubles crit damage, Twofold Torment status deals double damage, Between the Eyes +150% headshot, Duelist's Advantage +400% first shot)
- [STEELPATH,SCALING] Duviri Steel Path scaling: Duviri landscape: +20 enemy level with no health/shield/armor bonus; Undercroft: +100 level, 250% health/shield/armor; Dax levels +2 per stage (+5 SP)
- [ARCANE,CRIT] Duviri Arcanes: New: Longbow Sharpshot +300% next shot after headshot; Shotgun Vendetta +180% multishot +75% reload; Secondary Shiver +45% damage per Cold stack; Magus Aggress +300% crit damage heavy blades
- [MOD,MAGAZINE] Synth Charge: Now applies to Sepulcrum (not its alt-fire, which uses whole magazine)
- [ABILITY,AOE,MOD] Mirage Explosive Legerdemain: Explosion radius no longer affected by mods; fixed at 15m
- [STATUS,DOT,BUGFIX] Viral/Heat status: Fixed an enemy becoming invincible when Viral is reapplied just as the last Viral expires while Heat is active
- [WEAPON,AOE,MOD,BUGFIX] Blast radius mods: Fixed some weapons' impact AOE not affected by Blast Radius mods (e.g. Firestorm)
- [INCARNON,BUGFIX] Praedos Incarnon: Fixed refreshing Incarnon timer by heavy ground slam
- [WEAPON,ELEMENTS,BUGFIX] Tenet Ferrox / Tetra / Death Knell: Ferrox alt-fire now uses bonus elemental damage; Tetra affected by Void Fissure buff; Death Knell headshot buff fixed after respawn
- [WEAPON,BUGFIX] Battacor: Fixed alt-fire requiring all 3 charges instead of 1-2 charges to scale damage
- [ARCANE,STATUS,BUGFIX] Secondary Encumber: Now only triggers from Physical/Elemental status (not stagger); chaining weapons give primary target the bonus

**2023-04-27, Hotfix 33.0.1**

- [COMBO,MELEE,BUGFIX] Azothane: Fixed special shockwave attack not adding to combo counter

**2023-04-28, Hotfix 33.0.3**

- [MOD,CRIT,HEADSHOT,BUGFIX] Bombastine's Malice / Critical Frost decrees: Fixed Critical Frost bonus Cold damage sometimes triggering Bombastine's Malice

**2023-05-04, Hotfix 33.0.6**

- [INCARNON,STATUS] Skana Elemental Excess: Status chance bonus: Prisma Skana 30% -> 20%; Skana Prime 24% -> 10% (variant-specific values)
- [MELEE,HEAVY,MOD,BUGFIX] Edun heavy throw: Fixed melee mods not applying to Edun heavy attack throw
- [MOD,FORMULA,BUGFIX] Fearsome Bonanza / Duelist's Advantage decrees: Fearsome Bonanza no longer boosts other damage Decrees (exponential loop); Duelist's Advantage activation fixes

**2023-05-09, Hotfix 33.0.7**

- [INCARNON,MELEE,BUGFIX] Ceramic Dagger / Boltor Prime / Syam: Ceramic Dagger Evo II damage bonuses fixed; Boltor Prime Evo IV status 10% -> 18%; Syam heavy shockwaves now affected by melee damage mods

**2023-05-24, Hotfix 33.0.11**

- [MOD,CRIT,STATUS] Sentient Surge / Sentient Barrage: New augments: Ocucor +60% status/crit per Tendril; Battacor discharge infinite punch through, full charge gives +300% crit chance and crit damage
- [MOD,FIRERATE,BUGFIX] Irresistible Bombardment decree: Fixed fire rate bonus also increasing melee attack speed
- [ARCANE,ABILITY,BUGFIX] Exodia Force / Garuda Seeking Talons / Thermal Sunder: Garuda Slash damage no longer triggers Exodia Force; fixed extreme Thermal Sunder damage with Gauss present
- [ABILITY,OVERGUARD,BUGFIX] Grendel Regurgitate: Fixed slow on enemies with Overguard (immune unless Overguard cleared mid-slow)

**2023-05-26, Hotfix 33.0.13**

- [MOD,STATUS,BUGFIX] Venomous Touch decree: Fixed not granting guaranteed Toxin proc; Incarnon Atomos Evo II perks fixed; Torid no longer gains charges from Toxic Lash while in Incarnon form

**2023-06-21, Update 33.5**

- [ABILITY,MELEE,HEAVY] Kullervo passive: +75% Heavy Attack Efficiency and +100% heavy wind-up speed on all melee
- [WEAPON] Rauta: New shotgun with melee-combo synergy
- **R** [OVERGUARD,FORMULA] Warframe Overguard abilities: Several abilities/augments now give Overguard so On Damaged mods and arcanes (Adaptation, Arcane Avenger) can trigger from it
- **R** [STEELPATH,SCALING] Simulacrum Steel Path: Added Steel Path toggle: enemies gain extra +250% health, armor and shields
- [STATUS] Dax enemies: Dax can now be affected by multiple status stacks
- [INCARNON,STATUS,CRIT] Soma Incarnon Genesis: Soma Prime Incarnon now triggers Hata-Satya crit; more status, Slash-weighted; Fresh Havoc +4 -> +6 dmg (2x stacks); new Fatal Affliction +40% damage per status; Zeroed In crit damage +0.4x -> +0.6x
- [INCARNON,SLAM,MOD] Furax Incarnon: Melee slam damage mods now affect its AOE Heat damage on heavy slams
- [INCARNON] Dread Incarnon Stalker's Resentment: Evo II: damage +10 -> +50; with Hate and Despair hits add +10 damage stacking 5x; +10% fire rate stacks 5x
- [INCARNON,BUGFIX] Incarnon fixes: Zylok explosion hitting obstructed enemies; low level headshot kills filling gauge; Torid charging from dead enemies; Dual Toxocyst headshots; Bronco Prime max charges 40 -> 20 display
- [ARCANE,ABILITY] Arcane Power Ramp / Primary Blight / Secondary Outburst: Power Ramp +9% Ability Strength per cast (4x); Blight +3.6% crit damage and +1.8% multishot per Toxin proc (40x); Outburst +12% secondary crit damage per combo consumed
- [MOD,ELEMENTS,CRIT] Spiteful decrees: New decrees: Mercurial Bent -50% status duration +200% status chance; Churlish Chatter +150% multishot; Dominus Temper +10% damage per 100 health
- [MOD,MELEE,SLAM] Decrees on melee: Drifter Power Strikes and Warframe ground slams now benefit from Decree damage buffs; fixed On damage decrees cancelling each other

**2023-06-21, Hotfix 33.5.1**

- [WEAPON,RELOAD,BUGFIX] Rauta: Fixed reload time being slowed with Lock and Load mod

**2023-06-21, Hotfix 33.5.2**

- [INCARNON,STATUS,BUGFIX] Latron / Strun / Felarx / Acceltra: Latron Swift Punishment fixed at sprint speed 1.2+; Strun/Felarx Incarnon refill magazine on revert; Acceltra no longer self-damages with Primed Firestorm

**2023-06-23, Hotfix 33.5.3**

- [OVERGUARD,ABILITY,BUGFIX] Overguard with ability buffs: Fixed Overguard capping damage reduction at 50% (Gara Splinter Storm, Nezha Warding Halo, Baruuk Desolate Hands, 90%) and Mirage Eclipse (95%); other healing caps removed

**2023-06-28, Hotfix 33.5.4**

- [MOD,ABILITY,FORMULA,BUGFIX] Fortifying Will decree: Fixed billions-damage feedback with armor buff abilities by capping its Ability Strength at 500%; also fixed Rhino Charge Ironclad infinite armor stacking
- [ARCANE,ABILITY,BUGFIX] Arcane Power Ramp: Fixed unranked Power Ramp giving 100x intended Ability Strength (+2% stacking 4x)

**2023-07-06, Hotfix 33.5.5**

- [ABILITY,OVERGUARD,HEALTH] Kullervo: Base Overguard cap 5,000 -> 10,000 and scales with Ability Strength; base health 225 -> 325; 0.5s invulnerability when Overguard depleted
- [WEAPON,FALLOFF] Rauta: Damage falloff range 6m-16m -> 10m-20m
- [ABILITY,MOD,BUGFIX] Oberon Hallowed Reckoning augment: Fixed not scaling with duration or ability strength mods

**2023-07-27, Update 33.6**

- **R** [STATUS,FORMULA] Puncture (Weakened) status: Max stacks 10 -> 5; first stack enemy-attack debuff 30% -> 40%; per stack 5% -> 10%; max 75% -> 80%; each stack also +5% crit chance threshold on enemy (max 25%, additive after mods, not abilities/AOE)
- **R** [STATUS,FORMULA] Impact (Stagger) status: Max stacks 10 -> 5; mercy threshold 4% -> 8% per stack; Internal Bleeding/Hemorrhage unaffected
- **R** [STATUS,CRIT,FORMULA] Cold (Freeze) status: Max stacks 8 -> 9; per-stack slow 3.5% -> 5% (max slow 75%); new: enemy takes +10% crit damage on first stack, +5% per later stack up to 50% (additive after mods)
- [MOD,FORMULA] IPS damage mods: Rupture, Disruptor, Piercing Hit, Flechette, Sawtooth Clip, Shredder 30% -> 90%; Concussion Rounds, No Return, Razor Shot 60% -> 90%
- **R** [OVERGUARD,FORMULA] Player Overguard: All player Overguard gives full proc immunity; 0.5s invulnerability on depletion with no carry-over damage to health/shields (players only)
- [MOD,ARCANE] Incarnon genesis Boar/Gammacor/Angstrum/Gorgon/Anku: New Incarnon geneses added (stat changes in 33.6.4); Decree additions e.g. Baneful Harmony, Kexat's Pounce +180% airborne damage
- [MELEE,COMBO,BUGFIX] Heavy attacks / Rauta combo: Fixed consecutive heavy attacks not resetting combo multiplier; Rauta combo with Garuda Talons; Between the Eyes now applies to melee/Power Strike
- [STATUS,WEAPON,BUGFIX] Alt-fire charge weapons (Trumna, Sepulcrum): Fixed not gaining charges from kills by own status damage; also Dax cold proc resistance fixed
- [INCARNON,BUGFIX] Incarnon fixes: Torid Renewed Horror, Latron Incarnon not benefiting from Double Tap, Furis Haven Foray overshield bonus, Wrathful Advance inconsistent damage with Gunblades

**2023-07-31, Hotfix 33.6.1**

- [ABILITY,CRIT] Warframe ability crit chance values: Non-functional crit chance multipliers on some abilities removed with Enhanced Damage Numbers; actual damage unchanged
- [INCARNON,BUGFIX] Anku Incarnon: Fixed range and Slash bonus on slide attacks and status not applying

**2023-08-03, Hotfix 33.6.3**

- [ABILITY,CRIT,MOD,BUGFIX] Sevagoth Shadow Haze augment: Crit chance bonus now consistent regardless of ability range

**2023-08-15, Hotfix 33.6.4**

- [INCARNON,STATUS,CRIT] Gammacor Incarnon: Incarnon explosion damage 620 -> 660 (Synoid 760 -> 800); perk crit/status values raised; Transmutation charge twice as fast; direct hits charge it
- [INCARNON,STATUS,CRIT] Angstrum / Boar / Gorgon Incarnon: Perk crit chance 10% -> 14%, 6% -> 9% etc; Elemental Balance status now applies per projectile (was split by multishot); auto-fire replaces 1.2s charge delay
- [OVERGUARD,ABILITY] Intrepid Stand / Icy Avalanche: Styanax Overguard capped at 15k (at 100% strength, scales with Ability Strength); Frost Icy Avalanche Overguard now stacks on cast up to 15k
- [OVERGUARD,STATUS] Player Overguard: Now protects against Arctic Eximus slow auras

**2023-08-21, Hotfix 33.6.5**

- [INCARNON,STATUS,MELEE] Anku Incarnon: Slide attacks now grant +3 Range and guaranteed Bleed procs for 6s (replaces Slash bias); Evo II damage +20 -> +50

**2023-08-31, Hotfix 33.6.7**

- [WEAPON,CRIT,STATUS] Gotva Prime: Description clarified: when it inflicts a status, next shot has a chance for a Super Critical hit
- [WEAPON,COMBO,BUGFIX] Rauta combo count: Fixed combo count lasting indefinitely when Combo Duration is 0; now no combo gain if duration has no positive value

**2023-09-12, Hotfix 33.6.9**

- [INCARNON,MOD,BUGFIX] Latron Prime Incarnon / Double Tap: Fixed Incarnon mode not benefitting from Double Tap
- [ARCANE,HEAVY,FORMULA,BUGFIX] Exodia Contagion: Removed bug combo letting heavy attack multiplier buff its projectile damage via mid-air heavy attacks

**2023-10-18, Update 34.0**

- **R** [SHIELDS,FORMULA] Shield damage resistance: Tenno Shields damage resistance to all damage types 25% -> 50%
- **R** [SHIELDS,FORMULA] Shield Gating: Shield gate duration now scales with shields at break: 0.33s min to 2.5s cap (at 1150 shields), ~1.3s needs ~325 shields (was flat 1.3s full, 0.33s partial); partial shields use same scaling
- [SHIELDS,MOD] Catalyzing Shields: New corrupted mod: max shields -80%, gate scales 0.33s to 1.33s based on max shields; Decaying Dragon Keys now cap shield gate at 0.33s; Hildryn passive gate 3s -> 3.5s
- **R** [SHIELDS,MOD] Shield regen delay reduction cap: Shield regeneration delay reduction capped at 80%; Guardian Break reduction 90% -> 80% but duration 8s -> 12s; Fortitude recharge +80% -> +100%, Fast Deflection and Vigilante Vigor add recharge delay reduction
- **R** [HEALTH,SHIELDS,ARMOR,FORMULA] Health/Shield/Armor/Energy mods and base stats: Health, Shield, Energy, Armor mods now multiply the stat at current rank (max rank) instead of base rank; mod values cut (Vitality +440% -> +100%, Redirection +440% -> +100%, Steel Fiber +110% -> +100%) and Warframe base stats raised so totals stay similar
- [HEALTH,SHIELDS,ARMOR,MOD] Warframe stat mods list: Many mods lowered: Umbral Vitality/Archon Vitality +440% -> +100% Health, Physique +90% -> +20%, Augur Accord +180% -> +70% Shield, Vigor +120% -> +50%, Primed Vigor +220% -> +75%, Primed Flow +275% -> +185% Energy, Carapaces armor +60% -> +55% and health +90% -> +20%
- [HEALTH,SHIELDS,ARMOR] Warframe base stats: Nearly all Warframes got new Base/Max rank Health, Shield, Armor values (e.g. standard frame Health 150/450 -> 455/555, Shields 100/300 -> 270/370, Armor 100 -> 105); Nidus Prime and Lavos/Kullervo armor buffed
- [HEALTH,SHIELDS,ARMOR] Necramech and Archwing stats and mods: Necramech/Archwing stats now apply to max rank; Necramech Vitality +120% -> +100%, Necramech Redirection +220% -> +100%, Necramech Steel Fiber +90% -> +100% Armor; base/max Health, Shield, Armor values changed for Bonewidow, Voidrig, Amesha, Elytron, Itzal, Odonata
- **R** [FORMULA,SCALING] Archon Hunt damage attenuation: Damage attenuation caps (max damage per instance and per second) raised, and crit multipliers and other modifiers now apply BEFORE attenuation (previously after), preventing one-shot builds
- [FORMULA] Faction damage mods display: Faction damage mods (Bane, Cleanse, Expel, Smite, Railjack, Riven) now shown as multipliers (x1.3) not percent; values unchanged; clarified multiplier applies to final damage on hit
- [HEALTH,SCALING] Explosive Barrels: Barrels now deal a percentage of enemy Health (scales with level); range 15m -> 10m with distance-scaled damage; LN2 and Radium barrels apply full Cold/Radiation stacks; explosion line of sight no longer blocked by other enemies
- [MELEE,STATUS] Ground Finishers: Ground Finishers now ignore enemy armor like other finishers and deal Finisher Damage (no status proc); Hunter's Bonesaw gives 120% Finisher Damage instead of status chance; several mods/arcanes now accept ground finishers
- [MOD,STATUS] Entropy Burst / Napalm Grenade: Description clarified: +20 status chance is Final status chance (applies after mods like Rifle Aptitude), was labeled Base
- [ARCANE,CRIT,BUGFIX] Secondary Outburst: Buffed and fixed: on swapping to Secondary consume combo to give Secondary crit chance and crit damage 5/7/9/12/16/20% per combo for 30s
- [ABILITY,DOT,STATUS] Thermal Sunder (Helminth): Heat status scaling capped at 10x ability damage to stop unlimited exponential Heat proc DoT scaling
- [ABILITY,ARMOR,STATUS,ELEMENTS] Hydroid rework: Tempest Barrage/Tidal Surge Impact and Tentacle Swarm Magnetic changed to Corrosive; passive: first Corrosive proc strips 50% armor (was 26%) on enemies Hydroid damaged, allowing 100% strip; new Plunder permanently strips armor and gives armor and Corrosive damage buff; Viral Tempest augment Viral status, no Ability Strength
- [ABILITY,STATUS,ELEMENTS] Dagath: New frame: Viral damage with guaranteed status on Wyrd Scythes, Doom viral, Grave Spirit extra crit damage (doubled on Doomed), Rakhali's Cavalry viral and armor strip on Doomed; Dorrclave doubles Follow Through and guarantees status for 10 attacks (no exact numbers for Grave Spirit)
- [COMPANION,MOD,HEALTH,SHIELDS,ARMOR] Companion rework: Companions cannot die (60s incapacitate), base Health/Shield/Armor raised massively (e.g. Kubrow 200 armor, Sentinel 80 armor), no rank scaling; Link Vitality/Redirection/Fiber 125% share; Metal Fiber +110% -> +250% Armor, Enhanced Vitality 220% -> 250%; Pack Leader now 100 Health/hit with Overguard; companions can get Overguard, cannot be staggered
- [COMPANION,MOD,ELEMENTS,DOT] Companion mods (Fired Up, Self Destruct): Fired Up now +5% Heat damage per hit up to 100% resetting after 5s (was continuous fire requirement); Self Destruct now radial damage on Incapacitation instead of 600 Blast in 18m on death; Spare Parts marks enemy for +200% loot
- [COMPANION,MOD,CRIT,STATUS,FIRERATE,COMBO] New Bond mods: New companion bond mods: Tandem Bond (+6 combo, heavy attack buff), Aerial Bond (up to 35% status chance), Momentous Bond (120% random element), Reinforced Bond (+60% fire rate with 1200+ shields), Tenacious Bond (+0.6x final crit damage), Vicious Bond (15% armor strip), Contagious Bond (50% status spread), Manifold Bond
- [WEAPON,BUGFIX] Archgun/Incarnon misc fixes: Fixed Hema magazine shrinking with Equinox Duality; Nova Antimatter Drop host/client damage mismatch; Zephyr tornado shots not critting; Telos Boltor Incarnon Galvanized Aptitude tenfold hit damage; Stalker's Resentment (Dread) now resets only if ALL arrows miss
- [BUGFIX,STEELPATH,ARMOR] Steel Path fixes: Fixed Steel Path modifiers not applying to Void Angels and Ropalolyst-spawned enemies; armor indicators now use highest modified armor; Pathocyst heavy charged projectile damage fixed; Rauta passive combo, Braton Incarnon Prelude of Might condition (crit chance below 50%) fixed
- [BUGFIX,COMPANION,STATUS] Misc damage fixes: Fixed Diriga Electro Pulse applying extra Electricity procs based on FPS; Reflex Denial pulse damage reduced after first pulse; Mirage Eclipse damage reduction not applying in Duviri; Undercroft Jackal over-slowed by Cold
- [MELEE,SLAM,BUGFIX] K-Drive slam: K-Drive slam shockwave radial damage 5 -> 100 (direct impact still 1000)

**2023-10-18, Hotfix 34.0.1**

- [CRIT] Damage number crit tiers: Damage numbers now show an exclamation mark per crit tier above super crit, max 3 (display of higher crit tiers)
- [COMPANION,BUGFIX] Momentous Bond: Fixed bonus damage sometimes not applying for Clients

**2023-10-19, Hotfix 34.0.2**

- [ABILITY,HEALTH,SHIELDS,ARMOR] Chroma Elemental Ward: Elemental Ward buffs rebalanced for new base stats (e.g. Excalibur Health buff 200% -> 55% of new base 370 = 203.5), slightly buffed overall
- [ARCANE,SHIELDS,BUGFIX] Arcane Aegis: Fixed Arcane Aegis only triggering when not attacked instead of when Shields are damaged
- [ABILITY,ARMOR,BUGFIX] Rakhali's Cavalry: Fixed armor strip not applying in Client view
- [WEAPON,BEAM,BUGFIX] Shedu: Fixed beam damage instances sometimes quadrupling after battery recharge
- [COMPANION,CRIT,BUGFIX] Tenacious Bond: Fixed not counting Hunter Synergy +30% crit chance link

**2023-10-24, Hotfix 34.0.4**

- [COMPANION,MOD,BUGFIX] Reinforced Bond: Fixed fire rate buff also applying to Melee attack speed and persisting in Simulacrum after weapon change
- [COMPANION,BUGFIX,FIRERATE] Regen mod and Helios Deconstructor: Fixed Regen mod drastically increasing Helios Deconstructor rate of fire
- [COMPANION,MOD] Aerial Bond: Aerial Bond can now be triggered by kills from AOE weapons

**2023-10-26, Hotfix 34.0.5**

- [COMPANION,MOD] Astral Bond: Changed from 120% Void damage to Companion to 60% damage and 30% Void damage for 10s
- [COMPANION,COMBO,BUGFIX] Tandem Bond / Tenacious Bond: Tandem Bond's +6 combo no longer boosted by other Combo Chance sources; Tenacious Bond now counts Hunter Synergy crit chance link for 50% threshold
- [ABILITY,DOT,STATUS] Ulfrun's Descent (Voruna): Enemies killed by Slash proc from Ulfrun's Descent now trigger Lycath's Hunt Health orb drop chance

**2023-10-30, Hotfix 34.0.6**

- [COMPANION,MOD,BUGFIX] Fired Up: Fixed description showing 0% Heat damage at rank 0, intended 0.8%

**2023-11-02, Hotfix 34.0.7**

- [COMPANION,DOT,STATUS] Contagious Bond: Now spreads 50% of tick damage (max rank) of damage over time procs when killed enemy spreads, was 1 damage ticks before
- [WEAPON,BUGFIX] Furis Incarnon: Fixed Clients taking self-damage shooting Incarnon Furis inside bullet attractor fields

**2023-11-09, Hotfix 34.0.8**

- [AOE,BUGFIX] Explosive barrels: Barrels triggered by enemies applied 100% damage to players instead of intended 30%; now reduced to 30%

**2023-12-13, Update 35.0**

- [STATUS,MOD,ARCANE] Qorvex and Murmur mods: New Radiation damage mods (Radiated Reload, Atomic Fallout, Accelerated Isotope, Focus Radon, Containment Breach, Critical Meltdown) +60% Radiation plus secondary stat; Murmur faction mods x1.3 damage to Murmur
- **R** [MELEE,HEAVY,STANCE,MOD] Tennokai heavy attack system: New Tennokai system: 15% chance for symbol to appear, Tennokai heavy attack triggers faster windup with no combo consumed; Dreamer's Wrath +32% heavy crit damage, Master's Edge +60% Tennokai damage, Condition's Perfection +100% status chance
- [ARCANE,MELEE,CRIT,COMBO] New melee arcanes: Melee arcanes introduced: Melee Animosity (+42% crit chance on next heavy per hit up to 420%), Melee Duplicate (100% second strike on base crits), Melee Retaliation, Melee Exposure (60% Corrosive up to 240%), Melee Fortification, Melee Crescendo (+6 initial combo), Melee Vortex, Melee Influence
- [MOD,ARCANE] Archon Shard fused bonuses: Violet/Topaz/Emerald shard embed bonuses: +10% ability damage vs Electricity/Radiation/Corrosion status, +30% Primary Electricity, +25% melee crit damage, +30% Toxin status damage, +2 Corrosion stacks, Secondary crit chance +1% per Heat kill (max 50%)
- [ABILITY,STATUS] Qorvex abilities: New frame Qorvex: Radiation damage with guaranteed status, +3 punch through on weapons passive, Disometric Guard status immunity
- [WEAPON,BEAM,MULTISHOT] Mandonel: New archgun: charged shots form radiation field giving projectiles 2x damage, 2x status, +10% crit chance, +50% crit damage, +2 bounce, +1m punch through; Ekhein heavy attacks boost damage and attack speed
- [MOD,FIRERATE] Canticles and invocations: Lohk Canticle +30% fire rate to allies on kill; Jahu Canticle reduces enemy armor and shields 5% on kill; Ready Steel aura +24 initial combo; Shivering Contagion 30% Cold spread
- **R** [WEAPON,FORMULA] Archgun damage doubling (heavy weapons): Most Archguns had damage doubled, Profit Taker given 50% archgun damage resistance and Orowyrm 50% damage reduction vs Imperator; some archguns gained punch through, fire rate (8.33 -> 10.42, 10 -> 12.5), magazine 32 -> 64, ammo max
- [OVERGUARD] Archgun Deployer overguard: Using Archgun Deployer grants 2000 Overguard (capped, refreshed on redeploy)
- [STATUS,BUGFIX] Magnetic status on players: Magnetic status duration on players 6s -> 3s and energy drain 120 -> 90
- [STATUS,MOD,BUGFIX] Contagion Bond cap: Contagion Bond status stack transfer capped at 100 stacks total (enemies can still gain stacks from other sources)
- [HEALTH,HEADSHOT,SCALING] Voidrig Necramech: Voidrigs can take damage anywhere with damage attenuation (weak points deal more), shields removed, health slightly increased
- [BUGFIX,AOE] Exploding barrels fix: Barrels no longer deal full damage to Defense objectives; Companions and friendly NPCs take 30% instead of 100%
- [BUGFIX,MULTISHOT,FORMULA] Arum Spinosa / Quassus vs Archons: Max Damage Per Instance attenuation used primary single instance instead of alt-fire multi-instance, causing too high damage to Archons; fixed
- [BUGFIX,ABILITY] Misc ability damage fixes: Fixed Zephyr tornadoes not ticking until Elemental damage was shot in; Arcane Power Ramp stacks lost on Transference; Hildryn Pillage armor regenerating on Hydroid-marked enemies; Catabolyst Critical Mutation skipping reload; Voruna Shroud of Dynar crit color

**2023-12-18, Hotfix 35.0.3**

- [SCALING] Netracell enemy levels: Increased Netracell enemy levels by +30; Netracells no longer apply Steel Path modifiers
- [MOD,CRIT,BUGFIX] Topaz Archon Shard crit: Secondary crit chance embed bonus not working fixed attempt; Tauforged using 50% instead of 75%
- [HEAVY,SLAM,BUGFIX] Tennokai: Fixed Tennokai not applying to Heavy Slam Attacks
- [ARCANE,CRIT,BUGFIX] Magus Aggress: Description fixed to Critical Damage (+300% for 4 heavy attacks) not Critical Chance
- [MOD,ELEMENTS,BUGFIX] Violet Archon Shard / Melee Exposure: Violet Shard primary electricity bonus did not update with multiple shards; Melee Exposure counted Transference as ability cast

**2023-12-20, Hotfix 35.0.4**

- [MOD,CRIT,BUGFIX] Topaz Archon Shard: Secondary crit buff fixed, Tauforged now capped at 75% not 50%; bonuses were capped at one shard value, now stack (5 shards -> 250% cap instead of 50%)
- [MOD,CRIT,BUGFIX] Catabolyst Critical Mutation: Fixed augment incorrectly applying crit chance and crit damage buffs causing much higher damage than intended
- [ARCANE,STATUS,BUGFIX] Melee Influence: Fixed spreading status effects to invulnerable enemies

**2023-12-21, Hotfix 35.0.5**

- [MOD,CRIT,SHIELDS,BUGFIX] Topaz Archon Shard: Fixed buffs applying every 5 kills instead of every kill; fixed shield regen and secondary crit chance buffs not functioning

**2024-01-09, Hotfix 35.0.7**

- [MOD,SHIELDS] Topaz Archon Shard shield regen: Shield regen on Blast status no longer applies during Shield Gate and no longer removes Overshields
- [WEAPON,STATUS,ELEMENTS] Pangolin Prime slam: Slam now forces Slash status and changed damage type from Impact to Puncture, matching base Pangolin
- [MOD,BUGFIX] Topaz Archon Shard embed triggers: Fixed embed bonuses not triggering when killing blow would apply required condition (e.g. Electricity kill and ability damage bonus)
- [WEAPON,INCARNON,BUGFIX] Angstrum Incarnon: Fixed primary ammo pool exceeding max after Incarnon transform and ammo pickup

**2024-01-11, Hotfix 35.0.8**

- [COMPANION,CRIT,BUGFIX] Tenacious Bond: Fixed Final Critical Damage Multiplier not functioning

**2024-01-17, Hotfix 35.0.9**

- **R** [CRIT,FORMULA] Enemy critical hits: Enemies can no longer deal critical hits to players, Defense targets, Extractors, Rescue targets and other friendlies
- [MOD,CRIT,HEAVY,BUGFIX] Dreamer's Wrath: Fixed only giving +20% heavy attack crit damage instead of intended 32% at max rank
- [ARCANE,BUGFIX] Secondary Outburst: Fixed Client combo multipliers not consumed and Clients dealing less Secondary damage while buffed
- [MOD,CRIT,BUGFIX] Violet Archon Shard melee crit damage: Fixed extra +25% (+37% Tauforged) wrongly applying on top of the embed bonus
- [SCALING,BUGFIX] Terra Sniper Crewmans: Level 6 Terra snipers were doing over 1000 damage per shot; weapons lowered to be appropriate

**2024-02-20, Update 35.1**

- [MELEE,COMBO,BUGFIX] Melee Combo negative duration: Fixed gaining combo by unconventional means when Combo Duration negative and heavy attacks not consuming combo; fixed combo counter capped at 12x with Rauta and Tandem Bond for weapons with higher max combo
- [ABILITY,DOT,BUGFIX] Zephyr Tornadoes: Fixed unintended 500k damage cap that made tornadoes lose adapted elements; fixed Electricity endlessly chaining and adding to absorbed damage
- [ARCANE,STATUS,BUGFIX] Melee Influence: Fixed buffs applying to Mirage clones and being triggered by Dual Ichor Incarnon Toxin fields; fixed crash from status spread
- [ABILITY,HEALTH,BUGFIX] Trinity Well of Life: Well of Life no longer spawns wisps from self-stagger; now negates 5% (was 10%) max Health from non-ability-immune bosses (non-boss 10%)
- [WEAPON,MULTISHOT,BUGFIX] Grimoire alt-fire: Fixed alt-fire not benefiting from Multishot mods (now increases chain depth)
- [MOD,ARCANE,BUGFIX] Misc mod fixes: Fixed Aero Set increasing Double Tap 20% bonus duration; Primary and Melee arcanes being triggered by Secondary on K-Drive; on kill mods triggering all at once entering Rampart Turret
- [STATUS] Thrax Centurions / Legatus: Clear all active status effects when transitioning to spectral forms

**2024-02-28, Hotfix 35.1.2**

- [OVERGUARD,BUGFIX] Overguard: Fixed Killer's Confidence Decree overguard making players invulnerable in Undercroft (now cleared); Overguard now blocks Necraweb slow

**2024-03-27, Update 35.5**

- **R** [MELEE,SLAM,FORMULA,FALLOFF] Melee ground slam rework: Aerial ground slams now only radial damage (no direct hit) scaling with mods and status, with 2x multiplier (3x heavy slam) across all weapon classes; falloff min 50% (was ~0%), heavy slam 70%; stance combo slams unchanged
- [ABILITY,STATUS,ARMOR] Mirage Eclipse rework: Eclipse tap/hold: Solar Eclipse base 200% weapon damage, Lunar Eclipse 75% damage reduction with cap 90% (was 95%); Helminth Solar 30%, Lunar cap stays 75%; Prism lighting scaling removed, +100% damage with Solar Eclipse; Nourish Viral buff 75% -> 45%
- [ABILITY,DOT,ARMOR] Inaros rework: Sandstorm duration based, heals 50 HP/s per enemy; Scarab Shell armor 240 -> 350 and scales with Strength; Scarab Swarm deals 1/10th max Health as Corrosive per second
- [ABILITY,STATUS,MOD] Dante: New frame: +50% status chance on scanned targets passive, Dark Verse Slash damage, Tragedy blasts accumulated DoT, Pageflight makes enemies vulnerable to Status Chance
- [ABILITY,STATUS,CRIT,MELEE] Warframe augments added: New augments: Elusive Retribution (+5% melee attack speed and crit damage per elude up to 6), Valence Formation (Lavos 200% ability element to weapons with guaranteed status), Damage Decoy (reflected damage +350%), Divine Retribution (status spread, 1.5x status damage on spear explosions)
- [WEAPON,INCARNON,MELEE] Ruvox and Onos: New Incarnon weapons Ruvox (heavy slam spikes) and Onos (ramping damage, Heat blast at full power)
- [HEALTH,SCALING,BEAM,BUGFIX] Murmur enemies: Hollow Vein and Anatomizer health reduced; Hollow Vein beam damage was frame-rate tied (damage per frame), now fixed tick rate
- **R** [FORMULA,BUGFIX] Damage attenuation low framerate: Fixed low framerate (<30 FPS) delaying Damage Attenuation ramp so Archons/Liches could be one-shot
- [HEAVY,MELEE,BUGFIX] Mid-air heavy attack: Mid-air Heavy Attacks now perform Heavy Ground Slam; fixed heavy slide attacks not working with Tennokai and Heavy Decrees; fixed Initial Combo regen with Heavy Attack Efficiency and zero combo duration
- [HEALTH,HEADSHOT] Bonewidow rework: Bonewidow takes damage anywhere with attenuation (weak points more), Archgun changed Mausolon -> Morgha with slower fire rate, shield health increased
- [BUGFIX,ELEMENTS] Misc fixes: Puncture tooltip said 90% damage reduction max, intended 80%; Rakta Dark Dagger and Sancti Magistar now count damage to Overguard; Hydroid passive no longer blocks other armor strips

**2024-03-27, Hotfix 35.5.1**

- [ABILITY,BUGFIX] Chroma Guardian Armor: Augment bonus duration now capped at modded Vex Armor duration
- [SLAM,MOD,BUGFIX] Slam attacks and slam mods: Fixed slam attacks not benefiting from Melee Slam Damage mods

**2024-03-28, Hotfix 35.5.2**

- [ABILITY,BUGFIX] Dante Tragedy / Mirage Eclipse / Toxic Lash: Fixed Clients not dealing full Tragedy damage; Mirage Eclipse damage buff not applying to melee; Saryn Toxic Lash applying one Toxin instance instead of per damage instance on multishot
- [ABILITY,STATUS,BUGFIX] Augments: Fixed Loki Damage Decoy not applying Radiation status; Nidus Parasitic Vitality not scaling with Strength; Chroma Guardian Armor squad kill tracking

**2024-04-04, Hotfix 35.5.3**

- [ABILITY,OVERGUARD] Dante balance: Wordwarden weapon damage on warded allies 30% -> 50%; Triumph Overguard 5000 -> 2000 (regen 50 -> 100/s); Light Verse Overguard 500 -> 250; Pageflight no longer applies increased Status damage (reverted later in 35.5.6)
- [SLAM,MELEE,WEAPON] Arca Titron Slam Capacitor: Slam Capacitor changed from multiplicative (2x per charge, 1024x max) to additive (+1000% at 10 charges), charges no longer expire (was 20s); stance combo slams no longer consume charges
- [SCALING,STEELPATH] Deep Archimedea modifiers: Deep Archimedea: Empowered Enemies +100% Health/Shields +50% per squad member (max 300%); risk variables like Sealed Armor 90% less non-weak-point damage, Bolstered Belligerents Overguard 50% max health, Elemental Potency +100% elemental damage and +85% elemental resistance, Myopic Munitions
- [WEAPON,INCARNON,MOD] Onos Incarnon: Impaler Ferocity +10% (stacking 10x) -> flat +200% damage for 10s; Swift Deliverance projectile speed +30% -> +50%
- [ABILITY,ARMOR,BUGFIX] Banshee Sonic Boom: Fixed Sonic Boom stripping armor without the augment equipped

**2024-04-05, Hotfix 35.5.4**

- [ABILITY,OVERGUARD] Dante Light Verse and Triumph: Light Verse Overguard 250 -> 350 and Triumph 2000 -> 3000 at max rank (partial revert of 35.5.3)

**2024-04-10, Hotfix 35.5.6**

- [ABILITY,STATUS,DOT] Dante Pageflight and Tragedy: Pageflight status damage increase returned (50% at max, scales with Strength), reverting 35.5.3 removal; Tragedy gets 1 billion damage cap
- [ABILITY,MOD,OVERGUARD] Overguard interactions: Vex Armor now grants melee kill +15% armor and ranged kill +15% weapon damage (30% ranged weak point); Rage (+40%) and Hunter Adrenaline (+45%) convert ally-granted Overguard damage to Energy; Necramech Rage +15%, Kinetic Diversion +40%
- [ABILITY,AOE] Nezha Divine Retribution: Divine Spears set base radius of 14m (scales with Range) instead of -50% range while augment equipped
- [SLAM,WEAPON,MELEE] Arca Titron Slam Capacity: Max charges 10 -> 5; slam damage per charge +100% -> +250% (total +1000% -> +1250%); slam range 1m -> 2m per charge (total 10m); fixed guaranteed Electricity proc
- [WEAPON,MULTISHOT,BUGFIX] Akjara: Fixed projectile pattern (line offset) with multishot

**2024-04-17, Hotfix 35.5.7**

- [SCALING,HEALTH] Deep Archimedea defense targets: Auricle and Vitreum take 75% less damage from Rogue Voidrig/Bonewidow; Hollow Vein laser hits defense targets less often

**2024-04-24, Hotfix 35.5.8**

- [SCALING,FIRERATE] Deep Archimedea risk variables: New: Bold Venture (enemies -15% damage, take +15%, +15% speed/fire rate), Devil's Bargain (+25% fire rate for -50% ammo efficiency), Commanding Culverins (5x damage to Overguard and Necramechs)
- [WEAPON,INCARNON,BUGFIX] Phenmor/Laetum/Felarx Xata's Whisper: Fixed Xata's Whisper damage increase applying twice on Devouring/Devastating Attrition perks
- [MELEE,BUGFIX] Ghoulsaw / Rauta: Fixed Ghoulsaw not blocking raytraced projectiles and melee; Clients with Rauta gaining combo by shooting teammates

**2024-05-15, Update 35.6**

- [MOD,STATUS,MULTISHOT,CRIT] New augments: Clip Delegation (Sobek): next magazine +15% status chance and multishot per shot landed up to 15 stacks; Photon Overcharge (Glaxion): +90% crit damage and energy orb drops per Cold status
- [WEAPON] Kuva Sobek / Tenet Glaxion: New Kuva Sobek and Tenet Glaxion weapons (no exact stats in notes)

**2024-06-18, Update 36.0**

- [WEAPON,STATUS,MULTISHOT,CRIT] Evensong: New bow: arrows apply 7 Puncture stacks (target damage output -100%, +35% crit chance of damage taken); kills give allies +35% Multishot buff
- [WEAPON,CRIT,RELOAD] Cantare: New thrown secondary: returning blades have 300% crit chance; hitting with them gives allies +20% Reload Speed
- [WEAPON,HEAVY,DOT,STATUS,MELEE] Harmony: New scythe: Heavy Attacks condense all DoT status effects into a single instance; heavy kills give allies +30% Status Duration. Later given a headshot damage cap (37.0)
- [ABILITY,FACTION] Jade Judgments: Jade's Judgments increase enemy damage vulnerability by 50% for 10s; Deathbringer increases weapon damage; Jade's gaze strips Shields and Armor
- [ARCANE,OVERGUARD,ABILITY] New Arcanes (Secondary Surge/Fortifier, Melee Afflictions, Ice Storm, Battery): Secondary Surge: next shot damage multiplier per 200 Energy up to x8. Secondary Fortifier: Overguard per damage dealt to Overguard, x8 damage to Overguard. Melee Afflictions: +6 status stacks on knockdown/fling
- [MOD] Cannonade mods: New Cannonade mods: Semi-Rifle +240% damage, Semi-Pistol +300% damage, Shotgun +240% damage, each +1.5 Punch Through
- **R** [MOD,STATUS,DOT] Elementalist mods / Status Damage stat: New Elementalist dual-stat mods give +90% Status Damage; Status Damage raises per-tick damage of DoT statuses (Slash, Heat, Electricity, Toxin, Blast, Gas). Paired with Punch Through, Heavy wind-up, Reload or Magazine +60%
- [EXIMUS,BEAM] Jade Light Eximus: New Eximus type summons a Jade Light beam that deals increasing damage the longer it is in contact (about 8s duration)
- [MOD,ABILITY] Warframe augment mods: New augments: Dagath Grave Spirit augment (100% Doom chance), Protea Temporal Anchor augment, Sow spread in 15m, Chyrinka-related augment strips 50% armor and shields
- **R** [FACTION,ELEMENTS,FORMULA] Faction resistances rework: Health types (Ferrite, Alloy, etc.) replaced by 4 simplified health types; resistances/vulnerabilities are now per Faction, not per enemy health type
- **R** [FACTION,ELEMENTS] Faction damage modifiers: New default weaknesses: Grineer weak to Impact and Corrosive; Corpus weak to Puncture and Magnetic; Infested weak to Slash and Heat
- **R** [FACTION,ELEMENTS] Quest/sub-faction resistances: Orokin: weak Puncture/Viral, resist Radiation. Sentient: weak Cold/Radiation, resist Corrosive. Narmer: weak Slash/Toxin, resist Magnetic. Murmur: weak Electric/Radiation, resist Viral. Kuva Grineer, Corpus Amalgam, Deimos Infested have own tables
- **R** [ARMOR,STEELPATH,SCALING,FORMULA] Enemy Armor: Enemy armor capped at 2700 (90% DR) with minimum 200; Steel Path no longer increases armor; Armor Reduction formula altered to make partial armor strip more effective; Grineer get higher health scaling
- **R** [SHIELDS,SCALING,STEELPATH] Enemy Shields: Shields scale faster from level 80; unified recharge delay depends on damage taken (200% max delay on break); recharge rate scales with level and accelerates; Steel Path shield multiplier 6.25x -> 2.5x (was double applied)
- **R** [SCALING,HEALTH] Enemy EHP scaling: After level 75-80 enemy health and other stats grow faster to prevent EHP stagnation after armor changes
- **R** [STATUS,DOT,ELEMENTS] Blast status: Blast rework: each stack causes a mini explosion after 1.5s, 10 stacks cause a large 5m explosion dealing over 100% of base-inflicted damage; Status Duration delays application; inaccuracy effect removed
- **R** [STATUS,CRIT,ELEMENTS] Cold status: Cold max stacks 9 -> 10; at 10 stacks enemy is Frozen for 3s (no move, no shield recharge, double critical damage), then 3 stacks remain; bosses cannot be Frozen
- **R** [STATUS,SHIELDS,OVERGUARD,ELEMENTS] Magnetic status: Nullifier bubble damage min 300 / max 1200 per shot; reduces shield regen per stack; on shield/Overguard break deals Electric status damage as % of max shields per stack; stacks give bonus damage vs Overguard
- [STATUS,ELEMENTS] Gas status: Gas visuals changed to show DoT radius (VFX only listed)
- [ABILITY,STATUS,ELEMENTS] Frost rework: Frost abilities now apply Cold stacks (Freeze needs stacks, Snow Globe applies Cold per 3s, 10 stacks on cast, explodes with 3 stacks on break); passive grants 50 Armor per Cold enemy within 15m and +100% Cold duration
- [ABILITY,STATUS] Ember changes: Fireball: no hold charge, 500% charge bonus now default, 100% Heat status AoE, radius 2m -> 3m. Immolation energy cost at max heat 10 -> 4. Fire Blast armor strip now works on armor-strip-vulnerable bosses. Inferno ring can proc Heat
- [ABILITY,STATUS,BUGFIX] Gauss Thermal Sunder / Atlas Petrify: Thermal Sunder adds 10 Cold stacks during Redline (9 on second tap). Petrify raises damage type modifiers of petrified enemies by +50% (not scaled by mods)
- **R** [EXIMUS,ARMOR,HEALTH,SHIELDS] Eximus scaling: Armor scaling removed from Eximus; Eximus Health and Shield multipliers increased by 50% to compensate
- [ARCANE,CRIT,MOD] Duviri Decrees (Spiteful etc.): Decrees: Fault Finder weakpoint kills create field dealing 10/15/20% killing blow as Electricity; Storm Caller Electricity per reloaded bullet; Good Governance sacrifices x0.5 crit chance for x3 squad crit damage; Cloak and Dagger adds 100 Slash hit
- [INCARNON,MELEE] Magistar Incarnon Crushing Verdict: Follow-through changed from multiplicative to base: +100% -> +40%, no functional change intended
- [INCARNON,WEAPON] Braton Incarnon Genesis: Evolution III ammo restore changed from 10% of a pickup (8 ammo) to 10% of max ammo (60 on unmodded Braton Prime)
- [WEAPON,MOD,ELEMENTS] Kuva/Tenet Valence bonus: Kuva and Tenet elemental bonus of 58% or more now rounds up to 60%
- [EXIMUS,DOT] Juggernaut spine strike: Juggernaut ranged spine strike damage reduced (fewer Toxin procs, no numbers given)
- [MELEE] Finisher changes: Finisher context action distance 2m -> 3m; ground finishers now by context action; enemy size scaling reduced when no physical contact
- [MOD,ARCANE] Topaz Archon Shard: Blast-kill shield regen perk now only triggers on enemies killed with Blast, not enemies hit (previously worked on hit)
- [BUGFIX,MOD] Harmony headshot, Galvanized Aptitude, Pack Leader etc.: Fixes: Artemis Bow not benefitting from Galvanized Aptitude; Wolf Sledge not getting heavy wind-up bonuses; Incarnon weapons dealing less to enemies in Zephyr tornadoes; 5 Puncture stacks on VIP Overguard enemies instead of 3; Shields in Onslaught/Index not scaling

**2024-06-19, Hotfix 36.0.1**

- [BUGFIX,STATUS,ARMOR] Slash status armor bypass: Fixed Slash status not bypassing armor in the Simulacrum after swapping weapons or opening the Upgrade screen; also fixed Protea Blaze Artillery fire rate slower than intended (reverted to pre-36.0 value)

**2024-06-19, Hotfix 36.0.2**

- [SHIELDS,BUGFIX,ARCANE] Shield damage reduction / Crescendo / Secondary Fortifier: Player Necramech Shields get 50% damage reduction; fixed Warframe and Railjack shields missing 50% DR; fixed Melee Crescendo doubling initial combo on finishers; fixed Secondary Fortifier overwriting Overguard above 15k cap

**2024-06-20, Hotfix 36.0.3**

- [BUGFIX,CRIT,ABILITY] Sevagoth Shadow Haze / Manifold Bond / Jade Light: Fixed Shadow Haze crit chance (50% base) not scaling with Ability Strength; Manifold Bond triggering on status damage instead of kills; Jade Light beam doing significantly more damage after 36.0.2

**2024-06-26, Hotfix 36.0.4**

- [BUGFIX,CRIT,ABILITY] Snow Globe crit / Frost Icy Avalanche: Fixed Frost Snow Globe and Hound Null Audit bubble unintentionally doubling weapon crit damage when shooting through; Icy Avalanche augment now 60 Overguard per enemy plus 20% of Armor; fixed fire rate stat comparison display

**2024-07-20, Hotfix 36.0.5**

- [MOD,STATUS] Shivering Contagion / Boreal's Contempt: Shivering Contagion Cold spread chance scales with rank up to 100% at rank 5. Boreal's Contempt fixed: was giving +30% instead of intended +60% status damage at max rank
- [BUGFIX,STATUS] Dagath Rakhali's Cavalry / Blast self-damage: Fixed Rakhali's Cavalry applying armor strip without requiring Doom; fixed Clients taking self-damage from Blast detonation AoE; fixed Scyto Raknoid taking less damage than intended

**2024-07-25, Hotfix 36.0.8**

- [WEAPON,CRIT,HEADSHOT,MULTISHOT] AX-52 headshot crit: Aimed headshot crit chance buff now multiplicative (stacked multiply) instead of additive: +100% -> +400% described, effectiveness very slightly higher
- [EXIMUS] Jade Light Eximus damage: Jade Light no longer ramps damage against Defense/Excavator/Rescue targets; flat 100 damage per tick
- [FACTION,BUGFIX] Archon Narmer resistances: Fixed Archons in Archon Hunts not using Narmer weaknesses (weak to Slash and Toxin, resist Magnetic)

**2024-08-21, Update 36.1**

- [SCALING,FACTION] Low level enemy damage: Grineer and Corpus enemies below level 55 get higher base damage multiplier and better accuracy, scaling amended to keep high-level content unchanged

**2024-08-28, Hotfix 36.1.4**

- [BUGFIX,MELEE] Lethal Levitation: Fixed Naramon Way buff applying only to Primary/Secondary; now also boosts Melee weapon damage per lifted enemy

**2024-10-02, Update 37.0**

- [ABILITY,STATUS,MOD] Koumei augments: Higasa Serration (Alt fire applies random status, +450% damage) and Amanata Reagents (heavy attacks apply random status at 8x combo, +330% damage) augments
- [MOD,CRIT,HEAVY,COMBO,STATUS] Galvanized Steel/Reflex/Elementalist: New melee Galvanized mods: Steel +110% crit chance (2x on heavy), +30% crit damage per kill x4; Reflex +50% heavy efficiency, +20 initial combo x4; Elementalist +80% status damage, +30% status chance per kill x4
- [INCARNON,WEAPON] New Incarnon Geneses: Incarnon Geneses for Dera (Magnetic beams), Sybaris (4-round bursts, Blast), Cestra (crit chance ramps while firing), Okina (daggers apply max Cold stacks)
- [ABILITY,MOD] Hildryn, Voruna, Grendel, Gyre augments: Aegis Gale blast deals 15% max Shield; Prey of Dynar +50% damage vulnerability; Gastro bounces 3x with gas clouds; Coil Recharge 500 Electricity damage
- **R** [TAU,STATUS,FORMULA] Tau damage and status: New Tau damage type/status: Tau status gives Status Chance Vulnerability, 10% per stack up to 10 stacks (100%), each stack lasts 8s
- [ABILITY,TAU] Caliban Razor Gyre: Razor Gyre now deals Tau instead of Slash/Impact: 500 base Tau, 1000 on lifted enemies, 25% status chance
- [ABILITY,TAU,FACTION] Caliban Sentient Wrath: Deals 2000 base Tau damage with 35% damage vulnerability for 10s, no target cap (was 16), cast speed +25%
- [ABILITY,TAU,COMPANION] Caliban Lethal Progeny: Summons: Conculyst tornado damage 50 -> 1000; Ortholyst status chance 100% default / 300% artillery; Sentients get 10x damage vs non-Sentients, 45s duration, damage multiplier 2.5x base
- [ABILITY,TAU,BEAM] Caliban Fusion Strike: Damage type Blast -> Tau; beam 15,000 Tau per second, convergence explosion 750, detonation 5,000, 20% status chance; armor+shield strip 50% at 100 strength once; caliban invulnerable while casting
- [ABILITY,ELEMENTS,STATUS] Nova Null Star: Null Star: particle count 6 -> 12, damage type Slash -> Blast with guaranteed Blast proc, base damage 150 -> 300; DR applies to Shields too; Helminth version DR cap 90% -> 75%
- [ABILITY,ELEMENTS,STATUS] Nova Antimatter Drop: Damage type Radiation -> Blast with 100% status chance; only 5 shots absorbed for full charge; explosion uses line-of-sight checks; detonates immediately on impact
- [ABILITY,STATUS] Nova Molecular Prime: Tap for slow, hold for speed-up (both capped 75%); bonus damage multiplier now applies to Overguard, Health, Shields; killing primed enemies has 20% chance to proc Blast on nearby foes
- [ABILITY] Hildryn Balefire Charger: Max charged shot costs 200 Shield (was 400) and deals 1500 base damage (was 1000)
- [ABILITY,HEAVY,COMBO] Wukong Cloud Walker nerf: Wukong heavy attack animation cancel with Cloud Walker for spamming max combo was nerfed (specifics not shown in note)
- [COMPANION,WEAPON,CRIT,STATUS] Beast companion weapons: Kubrow, Predasite, Kavat and Vulpaphyla now have moddable weapons with per-type stats (e.g. Sunika 550 damage, 7.5% status, 7.5%/3.5x crit; Vasca 110 dmg, 25% status, 15%/2x); Hound base 152 -> 300 damage; Helminth Charger 350 -> 200 Slash + 50 Toxin, 5% -> 25% status
- [COMPANION,STATUS,MOD] Companion precepts and mods: Precept buffs: Sense Danger +200% damage to highlighted; Unleashed 300% damage vs Overguard; Draining Bite 5 Slash stacks at 150% weapon damage; Volatile Parasite explodes for 100% absorbed damage x1.4 on early death; Strain Fever fixed to +40% per cyst
- [COMPANION,MOD,ELEMENTS,STATUS] New Beast Claw mods: Elemental Claws +300% element and +300% status chance with conversion; Conditioning mods +140% melee damage converting physical type; Immunity Resistance +50% status damage; Cull the Weak +60% per status type; Assassin Posture +300% Overguard damage; Frenzied +80% status duration
- [WEAPON,COMPANION,CRIT,FIRERATE,RELOAD] Sentinel weapons rebalance: Many Sentinel weapons buffed: Burst Laser 7 -> 20 dmg, crit 2.5% -> 15%; Laser Rifle 8 -> 45 dmg; Vulcax 35 -> 500 dmg, reload 6 -> 3, punch through 1m -> 2m; Vulklok 85 -> 175; Artax status 3% -> 35%; Sweeper 7x6 -> 35x6; Stinger/Tazicor/Cryotra/Multron reworked
- **R** [ABILITY,FACTION] Damage vulnerability vs Shields/Overguard: Several abilities' Damage Vulnerability now also apply against enemy Shields and Overguard (previously Health only)
- [WEAPON,HEADSHOT,BUGFIX] Harmony headshot cap: Harmony headshot damage now has a damage cap; fixed its passive applying headshot bonuses twice and multiplying damage far above intended
- [BUGFIX,INCARNON] Torid Incarnon / Vauban passive / misc: Fixed Torid Incarnon gauge charging with Blast mod; Vauban passive +25% damage not applying to frozen-solid enemies; Jade Deathbringer not applying to melee; Lifted status flinging enemies; Opticor charged shot stats display

**2024-10-02, Hotfix 37.0.1**

- [COMPANION] Unleashed / Paralytic Spores descriptions: Unleashed now targets all Eximus units and deals 300% damage against Overguard; Paralytic Spores description clarified (160 damage, 15m spores, 50% slow for 10s)

**2024-10-03, Hotfix 37.0.2**

- [BUGFIX,ABILITY] Caliban Lethal Progeny multipliers: Fixed Lethal Progeny damage/health multipliers not scaling correctly (2.5x became 4x at 200% strength instead of 5x)
- [WEAPON,ELEMENTS,STATUS] Artax: 20% of Artax Cold damage no longer combines with other elements so it always inflicts Cold status

**2024-10-10, Hotfix 37.0.4**

- [INCARNON,STATUS,WEAPON] Sybaris Incarnon perks: Elemental Dominance base status: Dex +10% -> +15%, Prime +5% -> +8% (still doubles in Incarnon); Survivor's Edge Dex +8% -> +10%
- [BUGFIX,INCARNON,CRIT] Sicarus Incarnon multiplier: Fixed Sicarus Prime Incarnon damage multiplier stacking with gauge (up to 90x); compensated: Feigned Retreat/King's Gambit +35 -> +50 (Prime +40), Commodore's Fortune crit +14% -> +18%, Survivor's Edge +9% -> +12%, charges 90 -> 120
- [BUGFIX,MOD,CRIT,HEAVY] Galvanized Steel heavy crit: Fixed Galvanized Steel heavy attack crit being +330% instead of intended +220% (bug added +220% on top of +110%)
- [BUGFIX,COMPANION,STATUS] Venari Claws / misc: Fixed Khora Venari Claws having 20% status instead of 30%; Titania Razorwing Blitz speed/fire rate cap bug; Staticor ammo consumption temporary workaround; Okina Incarnon challenge
- [BUGFIX,MOD] Bell Ringer / Conclave Antimatter: Bell Ringer clarified: melee attacks knock down and apply +4 Impact; Antimatter Drop damage -60% in Conclave only

**2024-10-16, Hotfix 37.0.7**

- **R** [ELEMENTS,FORMULA,MOD] Parallel elemental damage (Virtues, Smoldering Strike, Outburst): Elemental damage from The Virtues Blessing, Smoldering Strike and Synthel's Outburst now added parallel to weapon elements instead of combining into combined elements; damage values unchanged
- [BUGFIX,COMPANION,INCARNON,SLAM] Claws status/damage types, Okina, Keratinos: Fixed Pharaoh/Medjay Claws status chance and Pharaoh damage types (Slash -> Puncture and Gas); Okina Incarnon duration 90 -> 180s; Keratinos allowed slam radius to stack indefinitely when heavy attacking

**2024-11-13, Hotfix 37.0.9**

- [BUGFIX,INCARNON,RELOAD,COMPANION] Ready Retaliation / Conditioning mods: Fixed Ready Retaliation (+100% reload speed on reload from empty) applying on every reload on Burston and Miter; fixed Conditioning mods converting Predasite elemental damage to physical
- [WEAPON,STATUS,CRIT] Quassus Prime: Known issue: status 15% -> 18%, projectile crit chance 30% -> 35%, crit damage 2x -> 2.5x to follow in hotfix

**2024-11-13, Hotfix 37.0.10**

- [WEAPON,STATUS,CRIT] Quassus Prime: Stat increases applied: status 15% -> 18%, projectile crit chance 30% -> 35%, crit damage 2x -> 2.5x

**2024-12-13, Update 38.0**

- [ARCANE,CRIT,STATUS,HEADSHOT] New Hex arcanes: Primary Crux weakpoint hit +30% status, +6% ammo eff x10; Secondary Enervate +10% crit chance per hit, reset after 6 super crits; Melee Doughty +1.0x crit multiplier per 10% Puncture status; Crepuscular +30% Ability Strength and x3 final crit multiplier while invisible; Truculence Viral on Overguard threshold
- [WEAPON,MOD,HEADSHOT,CRIT] New mods Acuity/Magnetic series: Primary/Pistol Acuity +350% weak point damage and +350% weak point crit chance (no multishot mods); Spectral Serration +330% damage while invisible; Merciless Gunfight +45% crit damage; Magnetic mods +60% Magnetic damage with secondary stat; Worthy Comradery aura +75% weak point crit chance; Summoner's Wrath +75% companion damage
- [FACTION,ELEMENTS] Scaldra and Techrot resistances: Scaldra weak to Impact and Corrosive, resist Gas; Techrot weak to Gas and Magnetic, resist Cold
- [ABILITY,CRIT,HEADSHOT,WEAPON] Cyte-09, Reconifex, Vesper 77: New Warframe Cyte-09 (passive +1% weak point crit per weak point kill up to 300%; Resupply adds elemental damage; Neutralizer sniper); Reconifex perfect reload infuses Heat damage; Vesper 77 aim raises critical damage multiplier
- [ABILITY,CRIT,STATUS,FACTION] Nyx rework: Nyx passive +40% crit chance per confused enemy up to +200%; Mind Control bonus damage +500% -> +750% and target bonus +500% -> +1000%; Chaos applies 10 Radiation stacks (100% bonus damage); Absorb now duration-based, Psychic Bolts grant fixed armor/shield/Overguard
- [ABILITY,HEALTH,SHIELDS] Trinity changes: Well of Life radius 15m -> 20m; Energy Vampire shield regen 150% -> 225%; Link target count scales with Power Strength; Blessing damage resistance persists on recast; passive health from max Energy
- [ABILITY,SHIELDS,OVERGUARD] Hildryn Pillage: Pillage now strips Shield directly instead of dealing damage so it bypasses Overguard and damage resistance
- **R** [ELEMENTS,FORMULA,MOD] Parallel elemental damage (Thermal Transfer, Valence Formation): Elemental damage from Thermal Transfer and Valence Formation augments and ally mods like Fireball Frenzy, Shock Trooper, Anabolic Pollination, Freeze Force now added parallel instead of combining
- [EXIMUS,STATUS,OVERGUARD] Infested Ancient changes: Toxic Ancient aura removed (keeps Toxin resistance) with flail giving guaranteed Toxin proc; Ancient Disruptor spinning arm guaranteed Magnetic procs; new Ancient Protector gives Overguard in 10m aura; Healer heals 20% max health per second
- [HEADSHOT,BUGFIX] Weakpoint hitboxes: Improved weakpoint hitboxes on Deimos Carnis; added weakpoints to Infested Chargers and Mutalists
- [BUGFIX,CRIT,MOD] Forced crit buffs lowering high crit weapons: Fixed buffs like Charm and Lohk Surge forcing 200% crit chance and unintentionally lowering weapons above 200% crit chance
- [BUGFIX,ABILITY] Dagath Spectral Spirit / Xaku headshots / Power Ramp: Fixed Spectral Spirit augment interacting with Wrathful Advance causing exponential damage on recasts; Client Xaku headshots not counting with Xata's Whisper; Ivara Empowered Quiver crit damage stacking indefinitely; Sobek Acid Shells LoS
- [BUGFIX,INCARNON,RELOAD] Felarx / Strun reload: Fixed Felarx reloading incredibly slowly and Incarnon Strun Blazing Barrel making reload less effective

**2024-12-14, Hotfix 38.0.1**

- [BUGFIX,SHIELDS] Ancient Healer Overguard script: Only a script error fix for Ancient Healers Overguard pulse and Viral Quills; no damage-relevant change beyond description

**2024-12-16, Hotfix 38.0.3**

- [HEALTH,SHIELDS,SCALING] Techrot Babau / Scaldra Dedicant: Scaldra Dedicant health halved; Techrot Babau Health and Shields reduced by 25%; Steel Path modifiers noted as applying twice on Babau in Faceoff (fixed in 38.0.4)
- [BUGFIX,ABILITY,CRIT] Cyte-09 Resupply / Melee Doughty: Fixed Resupply extra damage not scaling with Ability Strength; fixed negative Puncture Rivens inflating Melee Doughty crit multiplier; Eximus Moas only damageable by radial

**2024-12-17, Hotfix 38.0.4**

- [BUGFIX,STEELPATH,ARMOR] Faceoff Steel Path double modifiers / Psychic Bolts cap: Fixed Steel Path modifiers applying twice on Faceoff assassination targets; fixed Nyx Psychic Bolts max Armor cap not scaling with Ability Strength

**2024-12-18, Hotfix 38.0.5**

- [BUGFIX,ARCANE] Secondary Enervate: Fixed Secondary Enervate unintentionally working with Amps

**2025-01-09, Hotfix 38.0.6**

- [BUGFIX,STATUS,ABILITY] Cyte-09 / Reconifex heat procs / Cascadia Empowered: Fixed bonus Heat procs from Reconifex and Resupply not stacking; Neutralizer not affected by Ability Strength sources; Physical statuses not triggering Arcane Cascadia Empowered; Eximus spawn rate bug in Origin System

**2025-01-14, Hotfix 38.0.7**

- [ABILITY,MOD,FORMULA] Overpower Hex Override cap: Overpower Hex Override capped at +150% Ability Strength and -75% Efficiency to stop unintended high damage
- [BUGFIX,ABILITY] Hydroid Plunder: Fixed Plunder bonus damage duration not resetting on recast

**2025-02-06, Hotfix 38.0.8**

- [MOD,STATUS,HEADSHOT,WEAPON] Leaded Gas and Biotic Rounds augments: Vesper 77 Leaded Gas: weak point hit +300% Gas damage and status chance for 6s; AX-52 Biotic Rounds: weak point kill +150% Viral and Magnetic damage and status chance for 15s
- [FACTION,HEALTH,SCALING] Techrot faction: Techrot faction overall damage and Health increased (not Babau); no numbers given
- [BUGFIX,ABILITY,HEALTH] Trinity Well of Life: Well of Life immortality no longer insta-kills immune enemies/bosses/friendlies; ability-resistant enemies instead take up to 20k damage as health drain
- [BUGFIX,INCARNON,STATUS,ARCANE] Incarnon and arcane fixes: Fixed Dera Incarnon Crimson Overture applying to Secondary; Primary Exhilarate not triggering from Impact statuses from Nagantaka and Scourge; Felarx reload with Mounting Momentum; Lone Gun on Vasto; Reconifex perfect reload Heat buff issues; Clients not dealing extra damage on Barbican shield weak points
- [BUGFIX,ABILITY] Helminth second damage-boost ability: Fixed being able to infuse a second damage-boosting ability onto a Warframe via Helminth

**2025-02-14, Hotfix 38.0.11**

- [BUGFIX,WEAPON,RELOAD] Cedo / Cedo Prime: Fixed ammo being gained at start of reload instead of end

**2025-02-20, Hotfix 38.0.12**

- [WEAPON] Cedo Prime glaive speed: Alt fire glaive speed reduced from 105 m/s to 75 m/s for better homing (reverts earlier speed increase)
- [BUGFIX,WEAPON,ABILITY] Cedo trait / Nyx Absorb: Fixed Cedo and Cedo Prime signature trait converting 100% of secondary ammo instead of 50%; fixed damage absorbed from Chaos'd enemies not affecting Nyx Absorb explosion radius

**2025-03-19, Update 38.5**

- [ARCANE,CRIT,STATUS] Arcane Hot Shot: New arcane: +6% weapon Critical Chance for 10s when abilities inflict Heat status, stacks up to 50x
- [ABILITY,CRIT,ELEMENTS] Temple (Lizzie) abilities: New Warframe Temple: Overdrive adds crit chance vulnerability (Backbeat doubles it); Ripper's Wail adds Heat damage to allies' weapons on Backbeat; Exalted Solo switches elemental type (no numbers)
- [ELEMENTS,WEAPON] Elemental Vice / Valence Override: Kuva, Tenet and Coda weapons can freely swap the damage type of their Valence bonus; percentage stays the same (e.g. 48% Radiation becomes 48% Heat)
- [WEAPON,CRIT,STATUS] Coda weapons (Catabolyst, Caustacyst, Hema, Hirudo, Pathocyst, Mire, Pox, Synapse, Sporothrix, Tysis, Torxica): New Technocyte Coda variants have increased damage, crit chance/multiplier, status chance, magazine etc. over base (no numbers given); Catabolyst fires 3 grenades on manual reload
- [SCALING,OVERGUARD,FACTION] Temporal Archimedea modifiers: New mode: enemy Health/Shields +100% (+50% per squad member up to 300%); Sealed Armor 90% less non-weakpoint damage; Heavy Warfare 90% less from non-heavy weapons; Bold Venture +15% enemy damage taken; Bolstered Belligerents overguard 50% max HP; Exposed armor 0
- **R** [MELEE,COMBO,MOD,ARCANE] Exalted Weapons modding: Exalted weapons get Arcane slots; Acolyte, Amalgam and Melee Combo Counter mods now work on them; Stances give capacity; set bonuses computed from the active weapon; combo-reset interaction removed
- [ABILITY,MELEE,CRIT] Desert Wind / Excalibur Exalted Blade: Serene Storm/Exalted Blade waves can now gain combo and trigger Tennokai; Desert Wind crit chance 50% -> 35%; Slash Dash scales with Exalted Blade mods; Exalted Blade heavy attack releases a cross projectile
- [ABILITY,MELEE,CRIT,STATUS] Landslide Fists: Now moddable Exalted: crit chance 5% -> 35%, status chance 5% -> 15%, three-punch radius 4m/6m/8m
- [ABILITY,MELEE,CRIT,STATUS] Shattered Lash (Gara): Now Exalted: crit 20%, crit multiplier 2x, status 30%; base damage 800 -> 400; sweep radius 0.75m -> 1.75m
- [ABILITY,MELEE] Whipclaw: Now Exalted: base damage 300 -> 150, uses new ability combo counter
- **R** [ABILITY,COMBO,FORMULA] Ability Combo Counter: New ability combo system for Blade Storm, Landslide, Shattered Lash, Whipclaw: recasting within 5s gives 20 combo points per +1x; cap raised 4x -> 12x; ability damage scales 1:1 (was 0.25x of melee multiplier for pseudo-exalted)
- [ABILITY,CRIT,STATUS] Ash (Blade Storm, Shuriken, Teleport): Base damage 500 -> 750; Shadow Clones crit 5%, crit mult 1.2x, status 5%, damage 2000 -> 1500 finisher; each Blade Storm target hit once granting 3 combo; Teleport execute gives finisher bonus 200%
- [ABILITY,MOD,MELEE] Razorflies (Diwata): Razorflies no longer scale with melee mods equipped on Diwata; compensated with flight speed, invulnerability and damage vulnerability on attacks
- [OVERGUARD] Ancient Protector overguard: Overguard duration given by Ancient Protectors 20s -> 15s; Ancients and enemies with innate Overguard can no longer receive it
- [COMPANION,SHIELDS] Raksa Kubrow Protect: Now restores 30% of max shields (previously described 300 but actually restored 300 plus current shields) and adds shield regen for 3s
- [BUGFIX,CRIT,MOD] Acuity mods: Fixed Acuity mods causing unexpectedly high crit chance multipliers on certain weapons; now consistent on all weapons
- [BUGFIX,DOT,ABILITY] Volatile Parasite: Fixed doing 100x intended damage if the target died early
- [BUGFIX,INCARNON,FIRERATE,WEAPON] Paris Incarnon / Multron / Gammacor / Knell: Fixed Paris Incarnon Ardent Trigger +40% fire rate not applying; Multron magazine mods not adding bursts; Knell crit multiplier/status buff stuck active when dual-wielding with Glaive
- [BUGFIX,ABILITY,ELEMENTS] Baruuk Reactive Storm / Mirage Prism: Fixed Reactive Storm applying wrong vulnerability type vs factions with base weaknesses; fixed Mirage Prism not damaging enemies inside Frost snowglobe
- [BUGFIX,SCALING] Simulacrum enemy level cap: Fixed Mall Rotunda and Courtyard Simulacra not increasing Enemy Level Cap by +25

**2025-03-19, Hotfix 38.5.1**

- **R** [BUGFIX,MOD,ELEMENTS,DOT,STATUS] Elemental Augment mods: Fixed elemental Augment mods (e.g. Shock Trooper) not boosting status effect damage

**2025-03-20, Hotfix 38.5.2**

- [ARCANE,CRIT,STATUS] Arcane Hot Shot / Universal Fallout: Now apply to Exalted Weapon status effects (notably Mesa's Peacemaker)
- [BUGFIX,ABILITY] Temple heat buff cap: Fixed being able to exceed Temple's heat damage buff cap

**2025-03-25, Hotfix 38.5.3**

- [WEAPON,RELOAD] Coda Sporothrix: Magazine size 9 -> 11
- [MELEE,COMBO,MOD] Melee Crescendo: Now only increases initial combo on finishers performed with the weapon it is applied to; Rauta trait now gives combo to Exalted Melee if it is the active melee
- [ABILITY,ELEMENTS] Baruuk Reactive Storm: Augment now prioritizes Desert Wind dominant damage type if it matches enemy weakness, else combined elements
- [BUGFIX,ARCANE,CRIT] Melee Doughty with Shattered Lash: Fixed Doughty applying to arc version of attack; crit bonus only on the pure Puncture version; safeguard against negative ability damage
- [BUGFIX,MOD,WEAPON] Critical Mutation (Coda Catabolyst): Fixed buff capped at 270% instead of intended 300%
- [BUGFIX,WEAPON,INCARNON] Coda Bassocyst / Burston Incarnon / Cestra: Fixed Bassocyst alt-fire dealing no damage with Punch Through mods; Burston Ready Retaliation inconsistent
- [BUGFIX,ABILITY,MOD] Ripper's Wail / Sharpened Claws: Fixed Temple heat bonus applying to Abilities instead of only weapons; fixed Sharpened Claws not stripping armor when only Overguard was damaged

**2025-03-27, Hotfix 38.5.5**

- [WEAPON,MULTISHOT] Coda Bassocyst: Trait text: Mercy Kill grants +100% Damage and +100% Multishot
- [BUGFIX,ARCANE,CRIT] Melee Doughty: Fixed Doughty crit multiplier bonus cap unintentionally lowered to 10x by the Shattered Lash changes
- [ABILITY,ELEMENTS,FACTION] Baruuk Reactive Storm: Fixed converting all melee damage (should be only base Impact); weakness choice now consistent, prefers combined elements, never physical (fixes Impact preferred over Corrosive vs Grineer/Scaldra)

**2025-04-09, Hotfix 38.5.10**

- [BUGFIX,ABILITY] Dante Noctua: Fixed seeking projectiles not dealing damage to enemies outside the Simulacrum

**2025-04-17, Hotfix 38.5.11**

- [BUGFIX,HEALTH,OVERGUARD] Legacyte (Temporal Archimedea): Fixed Legacytes having double intended health; second Mitosis Legacyte now has Overguard
- [BUGFIX,STATUS] Impact status vs Scaldra Dedicant: Fixed Impact status not affecting Mercy threshold on Scaldra Dedicants
- [BUGFIX,MOD,ELEMENTS,DOT] Augments and abilities elemental bonuses: Fixed more Augments/Abilities not applying elemental bonuses to status effect damage

**2025-05-21, Update 38.6**

- [MOD,HEADSHOT,WEAPON] Pain Points (Athodai Augment): New: on Primary weak point hit +60% Weak Point Damage for 5s, stacks 10x
- [MOD,ABILITY,AOE] Spontaneous Singularity (Simulor Augment): New: orbs explode on impact with 90% bonus damage and 18% Singularity chance
- [HEALTH] Bailiff / Dedicant health: Bailiff health 700 -> 450; Dedicant health reduced about 30%
- [MOD,ABILITY,CRIT,STATUS,HEADSHOT] Ivara Concentrated Arrow Augment: Now 50% crit chance on fully charged shot, +50% on weak point hits; AoE explosion applies status (20% base) and has line-of-sight check within 5m
- [WEAPON,HEADSHOT] Athodai trait: Unique trait now triggers on weakpoint kills instead of only headshot kills; Exalted weapons can equip Energizing Shot (except AoE ones)
- **R** [BUGFIX,MOD,ELEMENTS,DOT] Elemental Augment mods (Shock Trooper etc.): Fixed element damage Augments not buffing status effect damage ticks
- [BUGFIX,ABILITY,CRIT] Volt Electric Shield: Fixed shield crit multiplier applying twice per shield to hitscan weapons (Opticor, Ferrox, Onos Incarnon), causing inflated damage
- [BUGFIX,COMBO,MELEE] Initial Combo vs Exalted abilities: Fixed Initial Combo not triggering while Mesa or Jade Exalted ability active; Heavy Attack mods not triggering from Exalted Blade energy blades for Clients
- [BUGFIX,ABILITY,ARMOR] Nyx Psychic Bolts: Fixed Armor gained resetting after 700 points instead of intended 1000
- [BUGFIX,INCARNON,RELOAD] Lex Incarnon / Sybaris Incarnon: Fixed Lex Hoplite Virtue not increasing base damage; Sybaris Ready Retaliation not increasing reload speed
- [BUGFIX,ARCANE,CRIT] Melee Doughty / Coda Motovore: Fixed Doughty applying crit bonus to non-Puncture portion (e.g. Corufell heavy); Motovore inheriting physical mods from Exalted melee with Doughty

**2025-06-25, Update 39.0**

- [ABILITY,ELEMENTS,STATUS] Oraxia abilities: New Warframe: Mercy's Kiss Toxin damage, Webbed Embrace increases damage vulnerability, Widow's Brood applies Toxin status, Silken Stride imbues ranged weapons with Toxin and status immunity
- [WEAPON,INCARNON,COMBO,HEAVY,MELEE] Thalys (Incarnon Heavy Scythe): New weapon: perks include +0.1 range per status (20x), +20% attack speed, +80% attack speed while sliding, shard damage and detonation on heavy attack, Void Splinters +100% crit chance on shards with -50% shard damage
- [WEAPON,STATUS,DOT] Spinnerex / Scyotid: New weapons: Spinnerex whip trait gives 10% burst chance per Toxin stack on death; Scyotid alt-fire snare groups up to 8 enemies, multiplied by multishot
- [HEALTH,ARMOR,ABILITY] Valkyr base stats: Health 650 (was 270), Armor 855 (was 630); Valkyr Prime Health 650 (was 270), Armor 1000 (was 735)
- [ABILITY,MELEE,COMBO] Valkyr passive (Rage): Rage accumulates on melee hits/kills giving up to 300% Melee Damage in real time; at 150%+ consumed to prevent death with 5s invulnerability
- [ABILITY] Valkyr Paralysis: Now costs 25 Energy not shields; adds 50% Melee Damage Vulnerability (scales with Strength), 30% slow, base 400 Impact damage
- [ABILITY,ARMOR,STATUS,STANCE,MELEE,COMBO] Valkyr Hysteria / Talons: Warcry armor tripled during Hysteria; status immune; lifesteal 100 per hit; forced Slash procs on several combos; some combo multipliers up to +300%; Hysteria damage split now 75% Slash / 25% Puncture (Impact removed)
- [MOD,ABILITY] Enraged (Valkyr Augment): Damage and Critical Chance bonus 200% -> 350%
- **R** [MELEE,SLAM,FORMULA] Melee Slam attacks: Slam damage now scales with height before slam, radius scales with fall height; fixed Nira's mod set bonus applying twice and multiplicatively (+100% turned 500 into 2000), now only applies to Slam attacks
- [BUGFIX,ELEMENTS] Rogue Culverin: Explosions now deal Electricity instead of unintended Tau damage
- [HEALTH,SHIELDS,ARMOR] Stalker in Duviri/Jade Shadows: Health 720 -> 1554, Shield 300 -> 560, Armor 125 -> 135
- [ABILITY,BUGFIX] Nyx Mind Control: Cannot be cast on immortal enemies (e.g. Garuda Blood Altar) to stop bonus damage reaching over a billion percent
- [MOD,ABILITY] Chroma Guardian Armor Augment: Now reduces squadmates damage by 75% within 50m instead of redirecting it to Chroma; duration per kill scales with Duration
- [HEALTH] Zealoid Prelate/Bastion: Base Health 11000 -> 7500; now responds properly to burst damage (old DPS thresholds removed)
- [WEAPON,BUGFIX] Ambassador: Auto-fire damage 24 -> 29; charged shot ammo cost 48 -> 16; fixed charged shot doing both Impact and Radial damage (roughly double damage)
- [INCARNON,COMBO,MELEE] Praedos / Ruvox Adept Reflexes: Initial combo from Adept Reflexes 15 -> 20
- [BUGFIX,ABILITY] Nova Null Stars: Fixed description 300 base damage but actually 200
- [BUGFIX,ARCANE,MELEE] Arcane Melee Doughty: Fixed not working on weapons with negative Impact and/or Slash damage
- [BUGFIX,STATUS] Impact finishers on heavy enemies: Fixed heavy units having permanently available finishers after Impact status expires
- [BUGFIX,ELEMENTS,MOD] Violet Archon Shard / Tranq Rifle: Fixed Violet shard adding Electricity damage to Tranq Rifle
- [BUGFIX,MOD,HEADSHOT,AOE] Ivara Concentrated Arrow / Spontaneous Singularity: Fixed certain weak points not triggering the arrow explosion; orbs failing to explode on certain objects

**2025-06-26, Hotfix 39.0.1**

- [ABILITY,ELEMENTS] Oraxia Silken Stride: Bonus Toxin damage 25% -> 40%

**2025-06-26, Hotfix 39.0.2**

- [BUGFIX,STEELPATH,HEALTH,SCALING] Zealoid Prelate: Fixed Steel Path modifiers applying twice; squad health scaling 1/2.5/5/6x -> 1/1.33/1.66/2x

**2025-07-03, Hotfix 39.0.4**

- [BUGFIX,STEELPATH,HEALTH,SCALING] The Fragmented bosses: Fixed Steel Path and Archimedea health modifiers applying twice

**2025-07-07, Hotfix 39.0.5**

- [BUGFIX,ABILITY] Oraxia Webbed Embrace: Fixed damage vulnerability not scaling with Ability Strength

**2025-07-23, Hotfix 39.0.7**

- [BUGFIX,ABILITY,ELEMENTS] Silken Stride / Power Strike: Fixed Toxin from Silken Stride applying to Incarnon mode of second weapon; fixed Naramon Power Strike with Sevagoth Shadow Claws losing combo

**2025-08-26, Update 39.1**

- [BUGFIX,COMPANION,MOD] Hunter set bonus: Fixed companion damage not being increased by Hunter set when attacking Slash-afflicted enemies
- [BUGFIX,ABILITY,CRIT,MOD] Unseen Dread augment: Fixed increasing Critical Chance instead of intended Critical Damage while invisible
- [BUGFIX,ARCANE,FIRERATE] Arcane Velocity / Peacemaker: Fixed fire rate bonus doubled for Peacemaker on non-Prime Mesa
- [BUGFIX,MULTISHOT,STATUS] Cyte-09 Resupply / Reconifex / Silken Stride status: Fixed bonus status effects not working with Multishot for Clients
- [BUGFIX,FORMULA,MOD] Marauder's Nerve damage reduction: Damage reduction now applies multiplicatively instead of additively (fixed invulnerability with Boreal set)
- [BUGFIX,INCARNON,WEAPON] Incarnon forms Dera Vandal, Cestra, Sicarus Prime: Fixed Incarnon forms not functioning as intended

**2025-08-28, Hotfix 39.1.2**

- [BUGFIX,STATUS,WEAPON] Vadarya Prime chain lightning: Fixed chain lightning triggering recursively off Blast status effects (blast no longer counts as a new hit)

**2025-10-16, Hotfix 40.0.2**

- **R** [FORMULA,SCALING] Damage Attenuation: Damage Attenuation removed from regular objective enemies (can be one-shot again); now only for true bosses/HUD health bar enemies, some values adjusted to allow one-shots
- [BUGFIX,ABILITY,AOE] Helminth Smite: Fixed subsumed Smite having incorrect Radial Damage value
- [BUGFIX,SCALING] Void Fissure enemy levels: Fixed enemy levels sometimes becoming negative after Host Migration

**2025-10-21, Hotfix 40.0.3**

- **R** [FORMULA,SCALING] MDPI (Max Damage Per Instance): Increased MDPI for Kuva Lich, Sisters of Parvos, Technocyte Coda and greatly for Eidolons; Skittergirl loses attenuation (90% DR, base health 50 -> 600); Techrot Babau base health 1500 -> 10000
- [BUGFIX,SCALING,ARMOR] Enemy level / Sevagoth Shadow Prime: Fixed enemy levels resetting to 1 after Host Migration; fixed Sevagoth Shadow Prime wrong armor; Nokko Stinkbrain not damaging as Client

**2025-12-10, Update 41.0**

- [STEELPATH,MOD,ABILITY] Descendia Blessings and Penances: New mode modifiers: e.g. Fervent Gunner +25% damage per ammo pickup (10x), Measured Force x3 damage after reload but reload twice as long, Leaded Discipline +400% magazine with -90% damage, Haunted Strength +200% status DoT, Hollow Decimation Eximus +100% damage taken
- [MOD,CRIT,FIRERATE,MULTISHOT,ARMOR] Perita Rebellion Initiative Buffs: Madurai +25% primary/secondary damage and +25% fire rate; Vazarin +25% health and status chance; Naramon +25% melee crit chance and damage; Unairu +25% armor and Impact damage; any school +25% multishot

**2025-12-11, Hotfix 41.0.1**

- [BUGFIX,ARCANE,ARMOR] Arcane Circumvent: Fixed triggering on enemies whose defenses were already stripped; description duration 5s -> 15s
- [BUGFIX,MELEE,MOD,STATUS] Melee Careen: Fixed not applying extra damage against enemies affected by Cold status

**2025-12-12, Hotfix 41.0.2**

- [STEELPATH,HEALTH,ARMOR,WEAPON] Perita Rebellion bosses / Hunhullus: Fixed Steel Path modifiers not applying to bosses and raised Steel Path health; Hunhullus now immune to armor stripping; Archguns buffed in Archwing stage to keep TTK
- [ARCANE] Arcane Persistence: Effect now negated by Nullifiers, Magnetic status and similar nullifying effects
- [BUGFIX,ARCANE,STATUS] Arcane Irradiate: Fixed triggering recursively off Blast status effects
- [BUGFIX,ARMOR,ABILITY] Unairu Tauron Strike Armor Motes: Fixed multiple motes allowing bypass of the Armor cap when picked up at once

**2025-12-16, Hotfix 41.0.3**

- [BUGFIX,MULTISHOT] Primary Overcharge: Fixed calculating infinite multishot
- [BUGFIX,ARCANE,DOT] Arcane Irradiate / Sacred Annihilation Blessing: Irradiate no longer triggers recursively off Cyte-09 Resupply elemental ammo; Sacred Annihilation no longer applies to melee or DoT
- [BUGFIX,ABILITY,ELEMENTS] Zid-An Uskos / Uriel Demon Vythelas: Fixed Uskos heat buff not applying to Exalted secondaries; Vythelas heat buff permanent instead of clearing

**2025-12-17, Hotfix 41.0.4**

- [BUGFIX,ARCANE,CRIT] Arcane Hot Shot with Uriel: Fixed Infernalis and Brimstone not triggering Hot Shot for Clients (damage not counted as Ability damage)

**2026-02-11, Update 41.1**

- [ABILITY,STATUS,ELEMENTS] Vauban passive and Tesla Nervos: Passive reads x1.25 damage to incapacitated enemies; Tesla Nervos electricity statuses trigger passive; Tesla Nervos status chance now scales with Power Strength
- [ABILITY,AOE,STATUS] Vauban Photon Strike: Explosion forces Blast status, deals double damage to Overguard, blast radius 5m -> 7m
- [ABILITY,ARMOR] Vauban Bastille: Armor strip applies to all enemies in range; Armor Bonus Cap 1000 -> 1500; allies gain armor at double rate while stripping; Vortex Magnetic status scales with Power Strength
- [BUGFIX,ABILITY] Ash Teleport Finisher: Fixed Teleport Finisher damage not scaling off Ability Strength

**2026-03-25, Update 42.0**

- [STATUS,EXIMUS] Player Cold status / Arctic Eximus: Cold on players: 25% slow non-stacking -> 10% slow per stack up to 4 (enemies unchanged); Arctic Eximus applies one Cold stack per second inside Globe only
- [ABILITY,DOT,STATUS] Vauban passive: Bonus now applies to all Electricity and Heat status effects; Cold counts as incapacitated only when frozen solid (10 stacks)
- [ABILITY,CRIT,STATUS,WEAPON,MELEE] Follie / Enkaus / Truth's Flame: New: Follie Self Portrait damage reduction cap 75% (Helminth); Enkaus dissolves inked enemies below 35% health; Truth's Flame +120% Melee Damage Tennokai window with 100 Heat/s curse on failure
- [WEAPON,STATUS,FIRERATE] Quanta / Coda Bubonico: Quanta alt-fire cubes now apply status on impact; Coda Bubonico has bigger magazine and fire rate ramps with continuous fire (no numbers)
- [ELEMENTS,ABILITY,MOD] Elemental ammo priority: Silken Stride Toxin takes priority over Cyte-09 Resupply and Uriel Runes; Resupply and Demonium now decided by whichever was picked up last
- [ABILITY,DOT] Harrow Thurible / Volt Speed: Thurible energy per kill now counts DoT kills triggered by headshots; Volt Speed squad movement bonus capped at 150%
- [BUGFIX,ARCANE,MOD] Secondary Enervate / Primary Crux / Secondary Irradiate: Fixed infinite Enervate stacking and shared counters across weapons; Primary Crux multishot counting for Clients and multiple triggers from elemental ammo; Irradiate multishot grouping
- [BUGFIX,ARCANE] Arcane Persistence / Circumvent / Battery: Persistence now applies consistently and reduces weapon status damage for Clients; Circumvent now fully strips armor on Heat/Corrosive enemies; Battery now works with Violet Archon Shard crit and energy requirement
- [BUGFIX,OVERGUARD] Overguard during invulnerability: Fixed player Overguard taking damage during invulnerability from Absorb, Slash Dash, Rakhali's Cavalry and Crucible Blast
- [BUGFIX,SCALING,STEELPATH] Steel Path Void Fissure / Lephantis: Fixed Steel Path Void Fissure launched from Sanctum or Chrysalith giving enemy levels extra +100; fixed Lephantis using Steel Path attenuation in normal mode
- [BUGFIX,WEAPON,MELEE] Klebrik Scaffold / Killing Blow: Fixed alt-fire ammo not reduced by ammo efficiency; fixed Killing Blow not applying to Corufell heavy projectile guided by Navigator
- [HEALTH,SHIELDS,ARMOR,SCALING] Excavators / Captain Vor: Excavator base health 1500 -> 2000 with steeper level scaling and shield-gating; Captain Vor old damage attenuation removed and shields raised

**2026-03-26, Hotfix 42.0.1**

- [BUGFIX,ABILITY] Follie Self Portrait: Fixed damage reduction being highest when effigy smallest; fixed Coda Bubonico alt-fire misbehaving with high fire rate

**2026-04-08, Hotfix 42.0.6**

- [MOD,ABILITY] Velox Conclusion / Sentient Incision: New augments: Velox Conclusion +0.6% Ability Strength per hit up to 60%; Sentient Incision +120% damage matching target weakness, not combined with other types
- [BUGFIX,WEAPON,FIRERATE] Dante Noctua: Fixed unintentionally high fire rate

**2026-04-09, Hotfix 42.0.7**

- [BUGFIX,ABILITY,CRIT] Voruna Ulfrun's Descent: Fixed not benefiting from crit damage/chance bonuses of Shroud of Dynar; Self Portrait DR not scaling from Eximus kills

**2026-04-27, Hotfix 42.0.8**

- [ABILITY,DOT,STATUS] Sickening Pulse: Description clarified: adds stacks by summing Slash, Heat and Toxin effect damage (excluding its own) into a new instance with refreshed timer

**2026-05-04, Hotfix 42.0.9**

- [FACTION,FORMULA] Heavy Warfare risk variable: Now enemies take x1.25 from Heavy Weapons and Thermian RPGs and 95% less from other sources (previously 90% less from non-heavy)
- [BUGFIX,ABILITY,MELEE] Xaku Grasp of Lohk / Chromatic Blade: Fixed Grasp of Lohk doing greatly reduced damage vs Acolytes; Chromatic Blade not applying to Exalted Blade heavy attacks

**2026-06-17, Update 43.0**

- [MELEE,SLAM,CRIT,STATUS] Pride / Wrath (Sirius and Orion scythes): Slam attacks grant 15% Status Chance (Pride) or 15% Critical Chance (Wrath) per enemy hit for 10s, stacking up to 10x
- [ABILITY,ELEMENTS,CRIT,STATUS] Sirius and Orion abilities: New Warframe: Jade Stars Heat damage and status, Gravitic Slash Slash damage while reducing shields/armor, Celestial Clash Blast damage with extra crit chance when star color matches
- [SCALING,STEELPATH] Steel Path Railjack: Steel Path for Railjack with +50 enemy level (instead of +100); no extra mod drop chance; Railjack component buffs (e.g. Zetki Shield Array turret damage +25% -> +100%, Gunnery rank 1 +50% turret damage)
- [ARCANE,AOE,CRIT,STATUS] New arcanes (Primary Compression, Secondary Cryogenic, Melee Assimilation): Primary Compression: x0.2 explosion radius for +100% damage per 1m lost; Cryogenic 3 Cold stacks on Puncture; Assimilation +150% heavy attack damage after shield break
- [INCARNON,WEAPON] New Incarnon Genesis (Vectis, Stug, Ballistica, Destreza, Obex): Five new Incarnon forms: Vectis slowing explosive headshot projectiles, Stug bouncing corrosive blobs, Ballistica Slash cross projectiles, Destreza heavy attack rapiers, Obex finisher radial attack
- [MOD,ABILITY] New augments (Reroot Rampage, Rhythm Guard): Reroot Rampage Sprodlings deal 250 Toxin per hit with more crit chance; Rhythm Guard grants 100 Overguard on Backbeat, doubling up to 1600
- [ABILITY,HEALTH,DOT,CRIT,STATUS] Nidus retouch: Health 555 -> 675 (Prime 650 -> 825); max Mutation Stacks 100 -> 200; Virulence damage on hit plus DoT; Teeming Virulence crit 120% -> 150%; Larva Burst Toxin status per grabbed enemy; Ravenous regen 20 -> 75
- [HEALTH,SHIELDS,ARMOR] Junction Specters: Standardized resistances to match Primed Vanguard; shields removed with health increased; Saryn Specter Toxic Lash bonus halved
- [WEAPON,STATUS,FIRERATE] Stug: Blobs at 10 stacks explode immediately; alt-fire charges faster, max stacks 6 -> 10
- [WEAPON,AOE,STATUS] Quanta: Trait text: cubes explode after 8s or on hit; shooting a cube causes chain detonation with x4 damage bonus and 6m radius
- [BUGFIX,ARCANE,ABILITY] Misc fixes: Fixed Leaded Gas bonus vanishing when trigger enemy dies; Secondary Enervate/Irradiate locked with Yareli Merulina; Tenet Quanta showing 100% radial status instead of 26% (UI); Truth's Flame heat self-damage circumventable

**2026-06-17, Hotfix 43.0.1**

- [WEAPON,STATUS,INCARNON] Stug Incarnon: Blob Embed Status Chance increased to 10%

**2026-06-18, Hotfix 43.0.2**

- [BUGFIX,ABILITY] Sirius and Orion: Fixed scaling Ability Strength infinitely via Diriga interaction

**2026-06-23, Hotfix 43.0.4**

- [INCARNON,WEAPON,MULTISHOT] Vectis Incarnon: Lone Enforcer base damage +50 -> +75 (+100 -> +150 Prime), Multishot 20% -> 25%; Incarnon projectile speed 200 -> 300
- [BUGFIX,INCARNON] Obex / Ballistica Prime Incarnon: Obex Evolution I gave 8000% finisher damage instead of 80%; Ballistica Prime ghosts affected by multishot (known issue); Stug Incarnon hitting through Limbo Rift

**2026-06-25, Hotfix 43.0.5**

- [ABILITY,STATUS,AOE] Sirius Jade Stars / Orion Event Horizon: Jade Stars Heat status chance 30% -> 100%; Event Horizon radius 6m -> 8m; fixed Jade Stars not triggering Hot Shot; Gravitic Slash now reduces shields/armor on enemies with Overguard
- [BUGFIX,INCARNON,MULTISHOT] Ballistica Prime Incarnon: Fixed multishot affecting number of ghosts spawned per kill
- [WEAPON] Railjack MK IV turrets: MK IV Railjack turrets about 50% more powerful than MK III, drop on Steel Path Railjack

**2026-06-30, Hotfix 43.0.6**

- [BUGFIX,ABILITY,STATUS] Sirius and Orion: Fixed attacks not triggering Jade Stars; Coronal Ejection only dealing one Heat status regardless of status chance
- [BUGFIX,INCARNON] Obex Incarnon Rapid Conclusion: Fixed Mercy and Finisher kills treated separately, resetting stacks

**2026-07-11, Hotfix 43.0.7**

- [BUGFIX,ARCANE,AOE] Primary Compression: Fixed not reducing explosion range and increasing damage for Tenet Envoy while aiming

**2026-08-12, Update 43.5**

- [MOD,ELEMENTS,STATUS] Prototype Shock Coils (EFV-8 Mars) / Overpressured Rounds (EFV-5 Jupiter): Shock Coils +90% Electric damage and 20% base chance of extra Electric status; Overpressured Rounds rifle kills add 120% falloff distance and reduce spread
- [ABILITY,STATUS,ELEMENTS] Sirius and Orion Celestial Clash / Jade Stars: Celestial Clash now guarantees status (Sirius Heat, Orion Slash); Jade Stars now uses improved line of sight
- [EXIMUS,ELEMENTS] Surge Eximus: New Eximus unit with triple strike of Electric damage
- [BUGFIX,INCARNON,MOD] Vectis Incarnon / Reroot Rampage / Silken Stride: Fixed Vectis Incarnon benefitting from Primed Chamber on every shot; Reroot Rampage first bounce dealing no damage; Silken Stride buff persisting without a secondary

**2026-08-13, Hotfix 43.5.2**

- [BUGFIX,ELEMENTS,ABILITY] Cyte-09 Resupply: Fixed damage of multiple Electric Ammo Packs stacking with each other

**2026-08-18, Hotfix 43.5.3**

- [EXIMUS,ELEMENTS] Surge Eximus: Electricity ability max range 50m; fixed damage being dealt over two ticks instead of one (total unchanged)
- [WEAPON,HEADSHOT] Athodai Prime Overdrive: Description changed: triggers on weakpoint kills (previously said headshot)
- [BUGFIX,INCARNON,RELOAD] Vectis (Prime): Fixed not having a fully reloaded magazine after exiting Incarnon Form

**2026-09-23, Update 44.0**

- [EXIMUS,FACTION] Entropic Eximus: New Eximus type on the Zariman with a near-impenetrable shield bubble; later hotfixes give exact damage-resistance numbers (see 44.0.1).
- [ABILITY,ELEMENTS,STATUS,ARMOR,SHIELDS,OVERGUARD] Narin (new Warframe): Cold passive: each Cold stack on enemies adds 1% chance of a Sangodae pickup giving Cold damage on Primary/Secondary for 10s. Neote inflicts Cold and Puncture; Naraemagi refills shields via Cold, Overguard if full; Hakchum adds Cold vulnerability; Nurinarim strips Armor/Shields and shatters Frozen enemies for radial Cold damage.
- [WEAPON,STATUS] Aksondol / Nunchasa: Aksondol reload creates a freezing mist that inflicts Cold status on enemies inside it, expanding per round reloaded. Nunchasa is new (no numbers).
- [WEAPON,HEAVY,MELEE] Corufell Prime: Faster Heavy Attacks via its Prime transformation (no numbers given).
- [MOD,ABILITY,ELEMENTS] Oraxia Brood's Oversurge / Uriel Infernum / Frost Cold Front / Grendel Gastroparesis: New augments: Brood's Oversurge 2000 Electricity damage and status in radius; Infernum fireballs 1500 Heat damage; Cold Front Snow Globe attached to Frost, +4% globe health per kill on frozen; Gastroparesis +15% Gas damage to Primary/Secondary per enemy consumed.
- [ABILITY,STATUS,ARMOR] Banshee Sonic Boom: Ragdoll removed (knockback+stun); Impact damage 50 -> 250; strips 70% Armor (scales with Strength up to 100%); guaranteed Impact status. Passive: ability casts apply max Puncture status on foes within 10m. Sonic Fracture augment grants up to 1500 Armor for 20s.
- [ABILITY,HEADSHOT] Banshee Sonar: Sonar Weak Spots are now true Weak Points, so Weak Point mods and arcanes work with them; prioritizes unmarked body parts.
- [ABILITY,STATUS,ELEMENTS,AOE] Banshee Sound Quake / Resonating Quake: Enemies in Sound Quake get guaranteed Blast status (chance falls with distance from center). Resonating Quake augment channel deals extra Gas damage/status, damage multiplier grows every second up to a cap, area lingers after channel.
- **R** [HEADSHOT,MOD,ARCANE,FORMULA] Weak Point Standardization: Conversion of "On Headshot" triggers to "On Weakpoint" begins: Galvanized Crosshairs, Galvanized Scope, Arcane Precision, Arcane Pistoleer now trigger on weak points. Helios Detect Vulnerability also applies Weak Points.
- [ABILITY] Grendel Regurgitate: Bonus damage now based on the enemy's max health rather than current health in his Gut.
- [HEALTH,SHIELDS,ARMOR] Hydroid / Hydroid Prime base stats: Shield and Armor values swapped: Hydroid Shields 365 -> 240, Armor 240 -> 365; Prime Shields 650 -> 290, Armor 290 -> 650 (corrected in 44.0.1).
- [OVERGUARD,STATUS,ARMOR,SHIELDS] Archimedea personal modifiers: Modifier list: Infected Wounds (Toxin proc on damage taken), Anemic Shields (max shields/overshield 500), Low Yield (radial blast radius 3m), Framecurse Syndrome (ability use costs 50 health + 150 shield damage), Fractured Armor group.
- [BUGFIX,ABILITY] Cyte-09 Resupply: Fixed Resupply pack bonus damage not being affected by Ability Strength when picked up from the ground.
- [BUGFIX,WEAPON] Voidrig Arquebex: Fixed Thumper and Eidolon limbs taking incorrect damage from Arquebex.
- [BUGFIX,WEAPON,RELOAD] Sirocco: Fixed Sirocco perfect reload not working outside Duviri.
- [BUGFIX,ARCANE,COMPANION] Arcane Concentration / Tenacious Bond: Fixed Arcane Concentration being stackable infinitely by swapping Sirius/Orion; fixed Tenacious Bond crit damage buff applying inconsistently.
- [BUGFIX,INCARNON,STATUS] Stug Incarnon: Fixed stacking Secondary Enervate by switching weapons before detonation; fixed Stug charge time bypass.
- [BUGFIX,COMPANION,TAU] Venato Prime / Yareli: Fixed Beast Companion melee dealing Tau status when Yareli on Merulina has Venato Prime equipped.
- [BUGFIX,ABILITY] Jade Symphony of Mercy: Fixed it increasing damage of Railjack armaments.
- [BUGFIX,STATUS,AOE] Aksondol / Fractured Armor / Marrowtick: Fixed Marrowtick grapple giving permanent status immunity for the rest of the Perita Rebellion (temporary immunity kept); fixed Front Artillery doing zero damage to disabled Crewship engines.

**2026-09-24, Hotfix 44.0.1**

- **R** [EXIMUS,FORMULA,FACTION] Entropic Eximus damage reduction: Non-melee damage reduced by 90% (Operators 75%); breaking the bubble does not remove resistance; bubble blocks projectiles and ability damage; companions do not target them; Neote-buffed melee breaks the bubble.
- [HEALTH,SHIELDS,ARMOR] Hydroid / Hydroid Prime stats: Corrects the swap: Hydroid Health 365, Shields 270, Armor 240; Hydroid Prime Health 650, Shields 370, Armor 290 (revises 44.0 Armor/Shield swap).
- [BUGFIX,EXIMUS] Eximus spawn count exploit: Fixed an elevator exploit giving ever-increasing Eximus spawn counts in Zariman Ten Zero.
- [BUGFIX,WEAPON,STATUS] Aksondol: Fixed cold mist from Aksondol reload wrongly triggering Secondary Enervate.

**2026-09-28, Hotfix 44.0.2**

- [EXIMUS,BUGFIX] Entropic Eximus damage reduction: Fixed the Entropic Eximus damage reduction being applied twice.
- [BUGFIX,ARCANE,ELEMENTS] Narin / Uriel passives: Fixed their passives granting permanent elemental buffs when applied with no weapon equipped.
- [BUGFIX,INCARNON,ELEMENTS] Dual Toxocyst Incarnon: Fixed Neurotoxin evolution not adding Toxin damage.
- [MOD] Shotgun Rivens: Shotgun Rivens can now roll Zoom stats (needed for spliced traits).

**2026-09-30, Hotfix 44.0.3**

- [ABILITY] Narin ammo packs / Nurinarim: Cold Ammo Pack duration 10s -> 15s; Nurinarim can fire projectiles at unmarked targets too; attacks on marked targets cost no Ice and deal increased damage (no numbers).
- [EXIMUS] Blitz Eximus shockwave: Base damage 250 -> 100.
- [BUGFIX,ABILITY,EXIMUS] Hildryn Balefire / Nurinarim: Fixed Balefire bypassing Entropic Eximus bubbles; fixed Nurinarim not damaging Severed Warden arms.

**2026-10-07, Update 44.1**

- [SCALING,HEALTH,SHIELDS,ARMOR] The Icebind mission scaling: Enemy level 999+; Empowered Enemies: health, shields and armor +200% and +100% per squad member up to +800%; Stunted Shields: shield gate immunity -50%.
- [STATUS,ARMOR,SHIELDS,OVERGUARD,COMBO,DOT] Icebind Personal Binds: Dull Blades -50% combo chance; Fractured Armor -10% armor for 10s per cast; Hypersensitive triples negative status duration; Secondary Wounds Puncture stack per hit taken; Dropped Guard -75% Overguard gain; Flankable -75% max shields; Undersupplied -75% max ammo; Ammo Deficit -75% ammo restore.
- [ARMOR,OVERGUARD,FORMULA,STATUS,FACTION] Icebind Mission/Tactical Binds: Archaic Armor: much higher armor, no normal stripping, each hit -1% max armor; Bolstered Belligerents: Overguard = 50% max health; Heavy Warfare: -90% damage from non-heavy weapons; Myopic Munitions: damage only within 15m; Miasmic Militia: immune to Toxin/Gas/Viral/Corrosive status.
- [MOD] Riven Splicing: New spliced traits: Weakpoint Damage, Weakpoint Crit Chance, Ammo Efficiency, Status Damage, Heavy Attack Damage, Slam Damage, Gas/Corrosive/Viral/Radiation/Blast/Magnetic damage, Damage vs Orokin/Techrot/Scaldra; built from specific trait pairs.
- [EXIMUS] Excavators / Defense objectives vs Blitz Eximus: Excavators and defense objectives take 90% less damage from Blitz Eximus shockwaves.

**2026-10-08, Hotfix 44.1.1**

- [BUGFIX,MOD] Spliced Weak Point Damage trait: Fixed Weak Point Damage spliced traits not applying their bonus damage.

**2026-10-22, Hotfix 44.1.3**

- **R** [FORMULA,MOD] Ammo Efficiency cap: Ammo Efficiency is now capped at 75% (1 in 4 shots uses ammo) across all sources; former 100% sources (Relic buffs) are reworded as Infinite Ammo.
- [MOD,ARCANE] AX-52 / Eternal Logistics: AX-52 hip-fire Ammo Efficiency 60% -> 75%; Eternal Logistics Amp ammo efficiency on Void Sling 72% -> 75%.
- [ARCANE,MOD] Arcane Pistoleer / Brain Storm / Skull Shots: Pistoleer: 60% chance for +102% efficiency 12s -> 60% (10% unranked) chance of Infinite Ammo 12s. Brain Storm: +100% efficiency 0.5s -> 40% chance Infinite Ammo 2s. Skull Shots: 100% efficiency 2s -> 40% chance Infinite Ammo 2s.
- [INCARNON] Bronco / Dera / Boltor Incarnon evolutions: Enough for Everyone +80% -> +75% Ammo Efficiency; Crimson Overture +20% for 5s stacking 4x -> +25% stacking 3x (base damage bonus unchanged).
- [MOD] Lyon Flowing Slayer: Slide/crouch Ammo Efficiency +90% -> +75%, otherwise -30% -> -25%.
- [MOD,BUGFIX,AOE,STATUS] Acid Shells / Thermagnetic Shells: Elemental Ammo statuses can no longer retrigger death explosions (Acid Shells, Thermagnetic Shells; they still gain Elemental Ammo damage/status); Acid Shells radius 15m -> 10m.
- **R** [MOD,WEAPON] Riven Dispositions removed: Dispositions removed (formerly 0.5 to 1.55); all Rivens use the multiplier equal to old 1.2 disposition; Heat Dagger 1.44, Heat Sword 1.48 and Dual Heat Swords 1.44 -> 1.2.

**2026-10-27, Hotfix 44.1.4**

- [MOD] Skull Shots (Viper): Buff can now retrigger while it is already active.
- [BUGFIX,MELEE,SLAM,HEAVY,MOD] Amanata Pressure: Fixed not applying to Heavy Slam Attacks and only affecting one enemy per Heavy Attack.

**2026-10-28, Hotfix 44.1.4.1**

- [MOD] Skull Shots (Viper): Buff can now retrigger while active (repeat of 44.1.4 note).
- [BUGFIX,MELEE,SLAM,HEAVY,MOD] Amanata Pressure: Fixed not applying to Heavy Slam Attacks and only affecting one enemy per Heavy Attack (repeat of 44.1.4).

**2026-12-09, Update 45**

- **R** [TAU,ELEMENTS,FORMULA] Tau damage and Combined types: Adds Bind (Tau + Impact), Marrow (Tau + Puncture) and Rend (Tau + Slash) combined damage types; a weapon needs base physical damage and both an IPS mod and a Tau mod to form them; base physical type does not decide the result; no Tau on Rivens.
- **R** [TAU,STATUS] Tau status Status Chance vulnerability: Reminder: each Tau stack gives +10% status chance vulnerability to afflicted enemies, up to 10 stacks (100% cap).
- **R** [TAU,STATUS,DOT] Bind status: Bind: killed foes pull enemies within 5m toward their bodies; range +1m per stack, up to 10 stacks.
- **R** [TAU,STATUS,FORMULA] Marrow status: Marrow redirects 15% of all damage received to the afflicted enemy per stack, up to 8 stacks (80% max); each source of Marrow (player, squadmate, companion) redirects independently.
- **R** [TAU,STATUS] Rend status: Rend: per stack 20% chance to drop a Health orb and 5% chance to drop an Energy orb; stacks up to 10x.
- [TAU,MOD,ELEMENTS] Sensate mods (Tau damage): Seven new Tau mods: Sensate Rounds/Shell/Shot/Claws/Strike at +90% Tau damage at max rank, Sensate Barrel/Edge at +120%; Sensate Claws must be paired with Brute/Disabling/Precision Conditioning for combined types.
- **R** [MOD,STATUS,TAU] IPS mod rework and Riven IPS: Impact, Puncture and Slash mods reworked with new stats/effects (values not listed in note); Rivens with IPS bonuses get x1.5 on those bonuses.
- **R** [STEELPATH,SCALING,FACTION] Tau Steel Path and levels: Perita and Fornax enemy levels 70-75 (170-175 on Steel Path); endless missions have faster scaling like Zariman Void Cascade; Hokra Brothers replace Acolytes; Steel Path unlockable without clearing the Origin one.
- [FACTION,SCALING] New factions Fornax Drowners and Sump Dazannah: Two new enemy factions (30+ units) with Simulacrum battlegroups (30% scan needed); Drowner grapple mercy kills; no stat numbers given.
- [MOD,ELEMENTS,FACTION,OVERGUARD,EXIMUS] Fornax Ante upgrades: Rain Soaked +25% Cold and Radiation damage in Fornax; Street Thug +25% physical damage; Heavy Metal +25% damage to Sentients with heavy weapons; Over-Under +50% damage to Overguard; Exhausted Eximus -25% Eximus ability damage; Striking Stamina +5s combo; Marrow Contagion spreads at 10% per stack past 8; Big Bind +2 max Bind stacks.
- [MOD,FACTION,HEADSHOT] New Tau mods (Sentient and Weakpoint): New mods: +220% damage and x1.33 vs Sentients; +132% fire rate and x1.33 vs Sentients; +180% weak point damage with +60% Electricity, Toxin or Cold; +300% weak point damage on enemies open to mercy kills; weak point hits apply Void status 2s.
- [MOD,ELEMENTS,CRIT,FIRERATE,MELEE] New Corrosive hybrid mods: +60% Corrosive combined with +40% Fire Rate, +40% Crit Damage, +40% Crit Chance, +1 Range, +10% Attack Speed, +40% Melee Damage, or +40% Ammo Maximum.
- [MOD,HEALTH,ARMOR,STATUS,AOE] Other new Tau mods: +75% Health and +25 health regen/s; +450 Armor and +30 Health after parkour for 5s; Eximus mercy kills refill magazines with Elemental Ammo 10s; mercy kills explode 9m for 45% remaining health in Blast; squad +12% Status Chance.
- [ARCANE,MULTISHOT,HEADSHOT,STATUS] Fornax arcanes (Transposition etc.): Names mostly missing; effects: melee hit 15% chance of 7 random statuses while combo under 5x; consume 18 Overguard per hit for +200% of consumed as base damage; 3-pellet weak point hit +200% non-weak point status chance 4s; 3-pellet non-weak hit +200% weak point damage 4s.
- [ARCANE,STATUS,ABILITY,CRIT] Perita arcanes (Excision, Glacier, Rapport): Excision +12% health regen 6s on Slash ability damage; Glacier +60% ability damage 7s vs Cold-affected; Rapport companion weapon damage +300% 5s on Blast ability damage; one arcane +300% crit chance 24s after damaging Overguard while invisible.
- [ARCANE,ELEMENTS,ABILITY] Tau Steel Path arcanes: Barricade: with Exalted weapon, damage reduction fixed at 70% ignoring others; Thermodynamic: energy pickup +24% weapon Cold (10 stacks, 20s), health pickup +24% Heat; Investment: Void Sling deals 6% max health per Impact stack in 15m; shield-break kills restore 48% max shields 3s.
- [ABILITY,STATUS,TAU,HEALTH] Brysko (new Warframe) and Corecracker: Portau cards Electricity damage/status; Blood Gambit reduces upfront damage and spreads it as Slash over time, with Life Steal and large Multishot; Corecracker Exalted deals Tau damage; Fan the Hammer high status chance; Laika adapts to enemy damage types.
- [WEAPON,STATUS,TAU,COMBO,MELEE] New Tau weapons: Narissen polearm Sunshower: +150% Finisher damage near 3+ enemies; Tau tonfas slide orbs apply heavy Tau status; Rauta Prime-like shotgun massively higher status chance and magazine; pellets raise combo count, +7s combo duration for Kullervo; glass-attack melee has innate 10s combo duration.
- [BUGFIX,FORMULA,FACTION] Sentient adaptation: Fixed Sentient adaptation not properly reducing the damage types they are adapted to.
- [BUGFIX,MOD,ABILITY,ELEMENTS] Garuda Talons: Fixed Talons not benefiting from Elemental Augment mod buffs.
- [BUGFIX,INCARNON,STATUS,DOT] Okina / Dual Ichor Incarnon: Fixed unique effects retriggering on kills of Gas-status enemies and causing recursive damage instances.
- [BUGFIX,MOD,ARCANE] Vehicle mod triggers: Fixed vehicles (Yareli on Merulina, Necramechs) unable to trigger Mods, Arcanes, Archon Mods.
- [BUGFIX,COMPANION,CRIT] Hunter Synergy: Fixed most Primary projectile weapons (Acceltra, Simulor, Tenet Envoy) not triggering the crit chance bonus for Beast Claws.
- [BUGFIX,MULTISHOT,MOD] Arbucep passive: Fixed passive not working with dynamic multishot (Primary Blight, Frostbite, Overcharge).
- [BUGFIX,RELOAD] Sequential reload weapons: Fixed reload being cancelled by bullet jumping for sequential reload weapons (Felarx, Strun, Zarr).
- [BUGFIX,WEAPON] Scyotid alt-fire: Fixed alt-fire being affected by Punch Through.
- [BUGFIX,ARCANE,ABILITY] Ivara Quiver / Arcane Concentration: Fixed Quiver alt-fire not triggering Arcane Concentration with Artemis Bow.
- [BUGFIX,MOD,ELEMENTS] Zid-An Uskos: Fixed stopping working after reaching 250% bonus Secondary Heat damage and dying as a Warframe.
- [BUGFIX,STATUS,TAU] Contagious Bond / Nokko Sprodlings: Fixed Tau status not spreading with Contagious Bond; fixed Nokko Sprodlings incorrectly triggering Tau damage with Venato Prime.
- [BUGFIX,STATUS] Blast damage recursion: Fixed a script error related to Blast damage recursion; fixed enemy Nullifier bubbles from allies taking player damage.
- [ABILITY,CRIT,HEAVY] Kullervo Wrathful Advance: Description updated: tap charges a Heavy Attack and temporarily raises Melee crit chance; hold teleports to marked location.
- [MOD,FACTION] Kinbound Hornet Strike (new): Pistol mod: +220% damage and x1.33 damage to Sentients (Umbral polarity)
- [MOD,FACTION,FIRERATE] Kinbound Gunslinger (new): Pistol mod: +132% fire rate and x1.33 damage to Sentients
- [MOD,HEADSHOT,ELEMENTS] Focus Fire / Overkill / Crack Shot (new): +180% weak point damage with +60% Electricity (rifle), Toxin (shotgun) or Cold (pistol)
- [MOD,HEADSHOT] Exploitation / Death Sender / Final Mercy (new): +300% weak point damage against enemies open to Mercy Kills (rifle, shotgun, pistol)
- [MOD,HEADSHOT,STATUS] Point Attraction (new): Weak point hits apply a 2 s Void status
- [MOD,ELEMENTS,FIRERATE,CRIT,MELEE] Caustic Trigger / Ravage / Scope / Reach / Furor / Edge / Ammo Chain (new): +60% Corrosive plus +40% fire rate, +40% crit damage, +40% crit chance, +1 range, +10% attack speed, +40% melee damage or +40% ammo max
- [MOD,STATUS] Elemental Focus (new aura): Squad +12% status chance
- [ARCANE,STATUS,MELEE,COMBO] Melee Scourge (new): On melee hit, 15% chance to apply 7 random statuses while combo count is under 5x
- [ARCANE,OVERGUARD] Secondary Dauntless (new): Consumes 18 Overguard per hit; base damage +200% of the consumed Overguard
- [ARCANE,HEADSHOT,STATUS] Shotgun Chipflip (new): 3-pellet weak point hits: +200% non-weak-point status chance 4 s; 3-pellet non-weak-point hits: +200% weak point damage 4 s
- [ARCANE,ABILITY,COMPANION] Arcane Glacier / Arcane Rapport (new): Glacier: +60% ability damage on Cold-affected targets 7 s; Rapport: companion weapon damage +300% 5 s after ability Blast damage
- [ARCANE,CRIT] Primary Darkshot (new): While invisible after damaging Overguard: +300% critical chance for 24 s
- [ARCANE,ELEMENTS] Arcane Thermodynamic (new): Energy pickup: +24% weapon Cold, health pickup: +24% weapon Heat; up to 10 stacks each, 20 s
- [ARCANE,ABILITY] Magus Phase / Secondary Targe (new): Magus Phase: Void Sling deals 6% max health per Impact stack to enemies within 15 m; Secondary Targe: weak point kills restore 48% shields for 3 s after shield break
- [MOD,ABILITY,MELEE,ELEMENTS] Undying Rampage / Blazing Glory (new augments): Inaros: melee kill sacrifices 2% max health for +20% melee damage; Jade: Glory on High kills add 10% melee Heat for 25 s
- [MOD,WEAPON] IPS mod rework values: The new Impact, Puncture and Slash mod values sit in collapsed spoilers of the official notes; the wiki patch page has no numbers (Reveal hidden contents)

**2026-12-09, Hotfix 45.0.1**

- [TAU,STATUS] Eidolon Rainseeds: Rainseeds are now absorbed via a context action; they release a spark applying Bind status to nearby enemies.

## Part C. Timeline per mechanic

Each list runs oldest to newest and ends with **Now**: the rule that applies after Hotfix 45.0.1 (2026-12-09), taken from the wiki page named in brackets (read 2026-12-10). When a later patch note and a wiki page disagree, the item is marked **CONFLICT** and neither is picked.

### Damage model, damage types and quantization
- Update 11.0 (2013-11-20): Damage 2.0. Impact, Puncture and Slash plus elements; health and armor types with their own modifiers.
- Hotfix 11.0.6 (2013-11-25), Update 11.3 (2013-12-12), Hotfixes 11.3.2 and 11.3.3 (2013-12-13): the resistance table is reworked twice and simplified; armor resistances now act on the armor value.
- Update 26.0 (2019-10-31): a weapon's innate damage is added to its base first and the shares are renormalized, so elemental mods stack as expected.
- Update 36.0 (2024-06-18): Damage 3.0. The 13 health types become 4. Weaknesses and resistances now depend on the faction: Grineer take extra Impact and Corrosive, Corpus extra Puncture and Magnetic, Infested extra Slash and Heat. Sub-faction tables were added too.
- Update 37.0 (2024-10-02): new Tau damage type.
- Update 45 (2026-12-09): new combined types Bind (Impact + Tau), Marrow (Puncture + Tau) and Rend (Slash + Tau). New factions Fornax Drowners and Sump Dazannah.
- **Now** [Damage/Calculation, Damage/Overview Table]: each type is quantized to the nearest 1/32 of the modded base damage. Each faction cell is x1.5 or x0.5, and Bind, Marrow and Rend have no faction cells.

### Elements and combining
- Hotfix 11.1.2 (2013-11-29): fixed two mods of the same element breaking combined types.
- Hotfix 11.5.3 (2013-12-21): elemental mods now act on splash and embed damage.
- Update 26.0 (2019-10-31): innate damage is renormalized (see above).
- Hotfix 37.0.7 (2024-10-16): The Virtues, Smoldering Strike and Synthel's Outburst add their element alongside the weapon's elements; it no longer combines.
- Update 38.0 (2024-12-13): the same rule now covers Thermal Transfer, Valence Formation and ally element mods (Fireball Frenzy, Shock Trooper, Anabolic Pollination, Freeze Force).
- Update 45 (2026-12-09): Bind, Marrow and Rend form only from an equipped IPS mod plus a Tau mod, on a weapon with base physical damage. Tau cannot roll on Rivens.
- **Now** [Damage/Calculation]: mod elements combine in slot order, with innate elements last. Each combined type is quantized as a sum. Added (parallel) elements never combine.

### Critical chance, critical damage and crit tiers
- Hotfix 7.7.3 (2013-04-12): critical chance raised on all weapons.
- Update 13.5 (2014-05-28): critical chance above 100% always crits, and the excess is the chance of a red crit.
- Update 14.10 (2014-10-08): radial explosions can crit.
- Update 21.0 (2017-06-29): orange tier for 100-200%, red above 200%. The notes call it a visual change.
- Hotfix 27.4.2 (2020-05-04): fixed projectiles getting more crit chance than intended.
- Update 33.6 (2023-07-27): each Puncture stack adds +5% flat crit chance (max 25%). Cold adds +10% crit damage on the first stack and +5% per later stack (max 50%). Both are added after mods.
- Hotfix 35.0.9 (2024-01-17): enemies can no longer crit.
- Update 36.0 (2024-06-18): Cold reaches 10 stacks and freezes; frozen enemies "receive double Critical Damage".
- **Now** [Critical Hit, rev 2026-09-02]:
  - CC = base x (1 + relative bonuses) + flat bonuses.
  - Crit tier = floor(CC); the next tier has chance frac(CC). Tier multiplier = 1 + tier x (CD - 1).
  - CD = base x (1 + relative bonuses) + flat bonuses (Cold, Arcane Crepuscular).
  - The base critical multiplier is quantized to steps of 32/4095 before mods.
  - Vigilante: +5% tier-up chance per mod.

### Headshots and weak points
- Hotfix 8.3.2 (2013-07-08): headshot and armor modifiers no longer apply to shields.
- Hotfix 16.4.5 (2015-05-06): headshots are a consistent 2x.
- Update 29.5 (2020-11-19): Void's bullet attractor redirects shots to the body part it was procced on, so headshots work.
- Hotfix 30.5.4 (2021-07-17): fixed headshots dealing double damage when damage spills from shields into health.
- Update 32.0 (2022-09-07): base headshot multiplier 2x -> 3x. Radial damage no longer headshots.
- Update 44.0 (2026-09-23): weak point standardization. Galvanized Crosshairs and Scope, Arcane Precision and Arcane Pistoleer now trigger on weak points.
- Update 45 (2026-12-09): new weak point damage mods (Focus Fire, Overkill, Crack Shot; Exploitation, Death Sender, Final Mercy).
- **Now** [Enemy Body Parts, rev 2026-11-27; Critical Hit]:
  - Head multiplier = (part multiplier + 1.5 x weak point damage) x (1 + headshot bonuses). Weak point damage counts 1.0x on non-head weak points.
  - Headcrit = HS x (1 + tier x (2 CD - 1)).
  - No headcrit for weapons with a 1x head multiplier, even when it is raised, or on Corpus humanoids.
  - The Murmur and Techrot heads are about 1.5x.
  - **CONFLICT**: Damage/Calculation (rev 2026-11-04) still lists Target Acquired as a weak point damage bonus added to the weak point multiplier. Enemy Body Parts and Target Acquired treat it as a separate headshot multiplier.

### Status chance and proc distribution
- Update 11.7 (2014-01-15): continuous weapons get status per second.
- Hotfix 16.1.3 (2015-03-26): proc resistance is rolled once for all types.
- Hotfix 22.13.1 (2018-02-15): fixed status chance on projectile weapons.
- Hotfixes 22.13.3 and 22.15 (2018-02-21, 2018-03-07): beams roll status per damage tick.
- Update 27.2 (2020-03-05): status overhaul.
  - Status chance above 100% can give two procs.
  - Shotgun status is per pellet.
  - The 0.25x elemental weighting is removed.
  - Every status stacks.
- Hotfix 30.7.2 (2021-09-09): Sentients can take status effects.
- Update 37.0 (2024-10-02): each Tau stack makes the target 10% more vulnerable to status (multiplicative), up to 10 stacks.
- **Now** [Status Effect, rev 2026-12-09; Damage/Tau Damage]:
  - SC = (base + base bonuses) x (1 + mods) + flat, then x (1 + 0.1 x Tau stacks).
  - Forced procs are not multiplied by Tau.
  - Procs follow the damage distribution of the hit.

### Status effects, one by one
- Impact. Update 27.2: stacks escalate. Update 27.3: 5+ procs cause a big stagger. Update 30.5: +4% Mercy threshold per proc. Update 33.6 (2023-07-27): max 5 stacks, +8% Mercy threshold per proc.
  - **Now** [Damage/Impact Damage; Status Effect duration table]: 6 s, 5 stacks.
  - **CONFLICT inside the wiki**: the Status Effect summary line says the target "flinches for 1 second". That is the stagger animation; the duration table and the Impact page both say 6 s.
- Puncture. Update 27.2: -30% enemy damage, +5% per stack, 75% cap, 6 s. Update 33.6: 5 stacks, -40%, +10% per stack, 80% cap, and +5% flat crit chance per stack (not on AoE or abilities).
  - **Now**: 10 s, 5 stacks, +5% to +25% flat CC.
- Slash. Update 27.2 (2020-03-05): the DoT also hits shields; it still bypasses armor.
  - **Now**: 0.35 x seed per tick, 6 s, ignores armor.
- Cold. Update 5.0: slows. Update 27.2: stacking slow. Update 32.3: max 10 -> 8. Update 33.6: 8 -> 9, crit damage bonus. Update 36.0: 9 -> 10, Frozen for 3 s with "double critical damage", and 3 stacks remain afterwards.
  - **Now** [Damage/Cold Damage, rev 2026-09-30]: +0.1 crit multiplier, then +0.05 per stack (+0.5 at 9 stacks), and the bonus doubles while Frozen. Not on AoE. Bosses and Overguard enemies cap at 4 stacks.
  - **CONFLICT (wording)**: the Update 36.0 note says Frozen targets take "double Critical Damage"; the Cold page reads that as "the Cold bonus doubles".
- Electricity. Update 33.6: stacks share one tick per second (like Heat) but keep their own timers.
  - **Now**: 0.5 x seed, 6 s, 3 m radius, starts ticking at 0 s.
- Heat. Update 26.0 (2019-10-31): strips armor to 50% and stacks its damage.
  - **Now** [Damage/Heat Damage]: strip goes 0 / 15.9 / 29.3 / 40.5 / 50% every 0.5 s x (1 + status duration). All stacks share one tick. Status duration and bonuses carry over to later stacks ("heat inherit").
- Toxin. Update 27.2: neutral against armor (was +25%), bypasses shields, 6 s.
  - **Now**: 0.5 x seed x (1 + Toxin bonus).
- Blast. Update 27.2: accuracy debuff. Update 36.0: reworked to a stack-and-detonate effect.
  - **Now** [Damage/Calculation; Status Effect]: 1.5 s per stack. An expiring stack deals max(1, 0.3 x H). At 10 stacks (4 on bosses), or on death, the stacks detonate for 3 x the sum of H in 5 m. There is no "+1".
- Corrosive. Update 27.2: 26%, +6% per stack, 80% at 10 stacks, 8 s.
  - **Now**: same. An Emerald Archon Shard adds +2 max stacks (+3 Tauforged), and 14 stacks remove all armor.
- Gas. Update 27.2: an AoE gas DoT replaces the old forced Toxin. Update 27.3: the radius grows with stacks, and the cloud keeps ticking after the host dies.
  - **Now**: 0.5 x seed x (1 + Gas bonus), counting only Gas mods. At most 10 instances; the oldest is replaced.
- Magnetic. Update 27.2: +100% shield damage, +25% per stack, 325% cap. Update 31.6: energy drain cut. Update 36.0: also amplifies Overguard; breaking shields or Overguard deals 3% of max per stack as Electricity.
  - **Now**: same.
- Radiation. Update 27.2: +100% damage to allies, +50% per stack, 550% cap, 12 s.
  - **Now**: same.
- Viral. Update 27.2: +100%, +25% per stack, 325% cap, 6 s. Update 31.6: no longer affects Overguard.
  - **Now**: same, on health only.
- Void. Update 29.1: Void becomes neutral. Update 29.5: bullet attractor redirects to the procced body part.
  - **Now**: 3 s, x1.5 against Overguard and Zariman.
- Tau. Update 37.0 (2024-10-02).
  - **Now**: 8 s, 10 stacks, +10% status vulnerability per stack.
- Bind, Marrow, Rend. Update 45 (2026-12-09).
  - Bind: 5 m pull, +1 m per stack, 10 stacks.
  - Marrow: redirects 15% of damage per stack, 8 stacks, 80% max.
  - Rend: +20% health orb and +5% energy orb chance per stack, 10 stacks.
  - None of them changes a damage number.
  - **CONFLICT**: the Marrow page (rev 2026-12-10) says 15% first, then +5% per stack, 50% at 8 stacks from one enemy, and 80% across enemies. The Update 45 note says 15% per stack up to 80%.

### Damage over time formula
- Update 11.3 (2013-12-12): elemental procs scale with weapon damage.
- Update 20.0 (2017-03-24): fixed DoT double-dipping the stealth multiplier.
- Update 26.0 (2019-10-31): Heat ticks stack.
- Update 33.6 (2023-07-27): Electricity stacks tick together.
- Update 36.0 (2024-06-18): new Status Damage stat (Elementalist mods) raises every DoT tick.
- Hotfix 38.5.1 and Update 38.6 (2025-03-19, 2025-05-21): elemental augments now raise DoT ticks.
- **Now** [Damage/Calculation DoT section, rev 2026-11-04; damage type pages]:
  - Tick = (sum of seeds + 1) x C x M. C = 0.35 for Slash, 0.5 for the others. M = (1 + element bonus) x (1 + faction) x (1 + status damage).
  - Seed = modded base damage x (1 + faction) x crit multiplier x body-part multiplier.
  - The "+1" counts once per consolidated tick (Heat, Electricity, Gas) and once per stack for Slash and Toxin.

### Armor and damage reduction
- Update 11.5 (2013-12-19): armor curve cut sharply.
- Update 27.2 (2020-03-05): armor, health and shield scaling move to an S curve.
- Update 32.0 (2022-09-07): ability armor strips take a percentage of total armor, not current.
- Update 36.0 (2024-06-18): armor is capped at 2700 (90% DR) with a 200 floor. Steel Path no longer raises armor. The DR formula changed to favour partial strips.
- **Now** [Armor, rev 2026-09-28; Corrosive Projection; Damage/Heat Damage]:
  - DR = 0.9 x sqrt(net armor / 2700); above 2700, net / (net + 300).
  - Each damage type deals at least 1 to an armored target.
  - Ability strips and Corrosive Projection (18% each, up to 4) add up as a share of total armor. The result multiplies with Heat (50%) and with Corrosive (20% + 6% per stack).

### Shields
- Hotfix 8.3.2 (2013-07-08): armor and headshots no longer apply to shields.
- Update 27.2 (2020-03-05): shield gating; Slash DoT hits shields; Toxin bypasses shields.
- Update 36.0 (2024-06-18): enemy shields scale faster from level 80. The Steel Path shield multiplier 6.25x -> 2.5x (it had been applied twice).
- Update 37.0 (2024-10-02): ability vulnerabilities apply to shields and Overguard.
- **Now** [Enemy Level Scaling; The Steel Path]: per-faction shield curves; Steel Path x2.5; Magnetic amplifies shields; Toxin bypasses them.

### Health and enemy level scaling
- Update 5.0 (2012-12-18) and Hotfix 7.7.1 (2013-04-04): early scaling tuning.
- Update 11.5 (2013-12-19): curves revised.
- Update 14.0 (2014-07-18): the 65535 health cap is removed.
- Hotfix 25.0.7 (2019-05-30): fixed high-level enemies dropping to 10 health.
- Update 27.2 (2020-03-05): S-curve scaling.
- Update 36.0 (2024-06-18): health grows faster after level 75-80.
- Update 45 (2026-12-09): Tau enemies are level 70-75 (170-175 on Steel Path), and endless Tau missions scale like Void Cascade.
- **Now** [Enemy Level Scaling, rev 2026-12-08]: smoothstep between two curves from level 70 to 80, per faction group. The page's revision of 2026-12-08 gives the binary32 evaluation order.

### Overguard
- Update 31.5 (2022-04-27): Eximus get Overguard. It is immune to crowd control, takes at most 4 Cold procs, and is weak to Void.
- Update 31.6 (2022-06-09): Overguard halved and moved to health; Viral no longer acts on it.
- Update 33.6 (2023-07-27): player Overguard is immune to procs. This applies to players only.
- Update 36.0 (2024-06-18): Magnetic amplifies Overguard.
- Update 37.0 (2024-10-02): ability vulnerability applies to Overguard.
- **Now** [Overguard, rev 2026-12-02]: enemies with Overguard still receive status effects but ignore their crowd control, with at most 4 Cold stacks. Overguard is neutral to every type except Void (x1.5). Its level scaling is on Enemy Level Scaling.

### The Steel Path
- Update 28.1 (2020-07-08): +100 levels and x2.5 health, armor and shields.
- Update 33.5 (2023-06-21): Simulacrum Steel Path toggle.
- Update 36.0 (2024-06-18): armor is no longer multiplied; the shield double application is fixed.
- Update 43.0 (2026-06-17): Railjack Steel Path is +50 levels.
- Update 45 (2026-12-09): Tau Steel Path keeps the same rules, with levels 170-175.
- **Now** [The Steel Path, rev 2026-10-14]: +100 levels, x2.5 health and shields, armor unchanged.

### Eximus
- Hotfix 25.0.7 (2019-05-30): level cap 9999.
- Update 31.5 (2022-04-27): new scaling plus Overguard.
- Update 32.2 (2022-11-30): base health about +30%.
- Update 36.0 (2024-06-18): no armor scaling; health and shield multipliers +50%.
- Hotfixes 44.0.1 and 44.0.2 (2026-09-24, 2026-09-28): Entropic Eximus take 90% less non-melee damage (75% from Operators). It was first applied twice.
- **Now** [Eximus; Enemy Level Scaling Eximus tabs]: growth steps at levels 15, 25, 35, 50 and 100. The Entropic Eximus reduction is a unit-specific rule.

### Factions and faction damage
- Update 18.1 (2015-12-16): Sentients adapt to each physical type separately.
- Update 29.10 (2021-03-19): fixed Bane mods applying twice.
- Update 34.0 (2023-10-18): faction mods are shown as multipliers (x1.3) on final damage; the values did not change.
- Update 36.0 (2024-06-18): faction resistance tables.
- Update 45 (2026-12-09):
  - new factions Fornax Drowners and Sump Dazannah;
  - Kinbound Hornet Strike and Kinbound Gunslinger each give "x1.33 damage to Sentients";
  - fixed Sentient adaptation not reducing the adapted types.
- **Now** [Faction Damage Mods; Roar]: faction bonuses add into one pool and multiply the hit by (1 + sum). They apply twice to DoT. Multiple Roars do not stack.

### Multishot
- Update 22.14 (2018-03-01): multishot applies more consistently to beams.
- Update 27.2 (2020-03-05): Multishot becomes its own stat.
- Hotfix 31.1.6 (2022-02-17): fixed Galvanized per-status damage being added to every projectile.
- **Now** [Multishot]: modded multishot = base x (1 + mods); the fraction is the chance of one more projectile.

### Fire rate, charge and burst
- Hotfix 17.4.3 (2015-09-16): fire rate mods shorten the gaps inside a burst.
- Update 32.2 (2022-11-30): semi-auto weapons rebalanced to lower fire rate and higher damage.
- **Now** [Damage/Calculation]:
  - auto, semi and held: the modded fire rate;
  - charge: 1 / (charge time + 1 / fire rate);
  - burst: N / (1 / FR + (N - 1) x burst delay).

### Reload, magazine and ammo efficiency
- Update 20.3 (2017-04-26): reload speed mods affect battery weapons.
- Update 32.0 and Hotfix 32.0.2 (2022-09): battery ammo regeneration nerfed, then reverted.
- Hotfix 44.1.3 (2026-10-22): Ammo Efficiency capped at 75%. The old 100% sources are now "Infinite Ammo".
- **Now** [Damage/Calculation; Ammo]: uptime = shots / (shots + effective FR x reload). Vectis takes -1 in the denominator. Epitaph ignores reload. Ammo efficiency is at most 75%.

### Melee: combo, heavy attacks, slams, stances
- Update 13.0 (2014-04-09): melee combo introduced.
- Update 26.0 (2019-10-31): Melee Phase 2.
  - The combo multiplier boosts heavy attacks only.
  - Heavy attacks spend the combo.
  - Blood Rush becomes +60% per tier, and Condition Overload +120% per status.
  - Combo duration 5 s.
- Hotfix 26.0.7 (2019-11-14): True Steel 120%, Sacrificial Steel 220%, x2 on heavy attacks.
- Update 30.5 (2021-07-06): Blood Rush 60% -> 40%; Condition Overload 120% -> 80%.
- Update 35.0 (2023-12-13): Tennokai heavy attacks.
- Update 35.5 (2024-03-27): slams are radial only, at 2x (3x heavy), with a falloff floor of 50% (70% heavy).
- Update 39.0 (2025-06-25): slam damage and radius scale with fall height. The Nira set bonus applies only to slams.
- **Now** [Melee Combo; Melee]:
  - Combo multiplier = 1 + floor(hits / 20), from 2x to 12x (Venka Prime 13x; Dex Nikana 11 hits per tier, 11x).
  - Heavy attack = hit x combo multiplier.
  - Slam Damage multiplies the other melee bonuses.

### AoE and falloff
- Update 7.9 (2013-04-26): falloff added to shotguns.
- Update 22.0 (2017-10-12): long-range falloff. Snipers fall off from 400 to 600 m, down to 50%.
- Update 27.2 (2020-03-05): self-damage removed; radial falloff 90%. Hotfix 27.2.2: some weapons' falloff reduced.
- Update 32.0 (2022-09-07): AoE cannot headshot.
- **Now** [Damage Falloff; Area of Effect]: f = 1 - R x clamp((d - start) / (end - start), 0, 1), per attack data. Condition Overload and Galvanized bonuses do not apply to AoE.

### Beams (continuous weapons)
- Hotfixes 22.13.3 and 22.13.4, and Updates 22.14 and 22.15 (2018-02 to 2018-03): beams become hitscan with a damage ramp; status is rolled per tick.
- **Now** [Continuous Weapon]: ramp-up assumed full in the wiki DPS formulas. Beams cannot form Bind (Update 45).

### Incarnon
- Update 31.5 (2022-04-27): Incarnon system.
- Hotfix 31.5.7 (2022-05-06): evolution crit and status bonuses made additive.
- Hotfix 44.1.3 (2026-10-22): Enough for Everyone ammo efficiency 80% -> 75%. Crimson Overture is +25% stacking 3x (was +20% stacking 4x).
- **Now** [Incarnon]: evolution bonuses are base or relative bonuses as the wiki lists them per weapon.

### Arcanes
- Update 27.2 (2020-03-05): max rank 5; duplicate arcanes no longer allowed.
- Update 30.5 (2021-07-06): primary and secondary arcane slots.
- Update 31.6 (2022-06-09): rank scaling rework; only one stat scales with rank.
- Update 44.0 (2026-09-23): Arcane Precision and Arcane Pistoleer trigger on weak points.
- Update 45 (2026-12-09): new arcanes (Thermodynamic, Darkshot, Dauntless, Chipflip, Scourge and others).

### Rivens
- Hotfix 19.0.6 (2016-11-18): dispositions introduced.
- Hotfix 19.5.4 (2017-01-03): negative stat exploits fixed.
- Update 24.0 (2018-11-08): dispositions retuned.
- Update 26.1 (2019-11-22): melee Riven crit chance doubled, x2 on heavy attacks.
- Hotfix 44.1.3 (2026-10-22): dispositions removed; every Riven uses the old 1.2 multiplier.
- Update 45 (2026-12-09): Riven IPS bonuses x1.5. Tau cannot roll.
- **Now** [Riven Mods, rev 2026-12-10]: one multiplier for all weapons.

### Boss damage attenuation (not in the app)
- Update 34.0 (2023-10-18): attenuation caps raised; crit and other modifiers apply before attenuation.
- Update 35.5 (2024-03-27): fixed the framerate bug.
- Hotfix 40.0.2 (2025-10-16): attenuation removed from regular objective enemies.
- Hotfix 40.0.3 (2025-10-21): max damage per instance raised for Liches, Sisters, Coda and Eidolons.
