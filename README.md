# Sleep Agent V0.5.1

Local-first personal sleep support PWA. A voluntary, flexible roadmap: five stages, roughly six weeks, no automatic advancement or prescription. This is general self-help support, not a clinically validated CBT-I program or diagnosis.

## V0.5.1
Updated the progressive muscle relaxation guide with 26 distinct cues; shortened pauses, reduced its background by approximately 7.5 dB, kept ten-minute duration. Other tracks unchanged.

## V0.5
Five original prerecorded Mandarin narration MP3s with quiet natural ambience: muscle relaxation and body scan (10 min each), anxiety and natural breathing (5 min each), acceptance (8 min). Timed quiet intervals and gentle fades. Native media playback with Media Session metadata; background playback depends on iOS. Audio is streamed and not guaranteed offline.

## V0.4
Three main tabs: Today, Relax, Records. Four timed, original Chinese relaxation scripts rendered by the device speech synthesis; no prerecorded audio files. Lock screen/background speech may pause; test on iPhone. Progressive relaxation uses gentle contraction only where comfortable, skips neck contraction and painful areas. See [VA progressive relaxation guidance](https://www.va.gov/WHOLEHEALTH/veteran-handouts/docs/ProgressMuscleRelax__Final508_11-13-2018.pdf). The sync button launches a user-configured existing Shortcut; data transfer and automation still require configuration and testing.

## Use
Open the deployed HTTPS site on iPhone Safari, then add to the home screen. Existing browser data uses the same localStorage key as V0.2. The plan starts locally on first launch. Choose the current phase, optional weekly difficulty/focus, and skip daily actions freely.

- Trends: 7/14/28 days, averages over effective recorded days only, missing data and confirmed sleeplessness distinguished; conflicts excluded. Naps are not separated, and records may be incomplete.
- Assistant: one-tap night guidance, optional OS speech, typed or system dictation notes with categories and resume points.
- Settings: manual JSON import, links for Shortcuts, selectable reminder times, backup export and restore. The app cannot schedule iOS background tasks; use Shortcuts personal automations. Health access, device unlock, storage differences and notification behavior require device testing.
- Backups contain potentially sensitive health information. Store privately. No private data or credentials are bundled. No third-party telemetry or model API is called. URL fragment sync avoids ordinary server transmission but fragments may briefly exist in device history, logs or clipboard; don't share payload links.

## Sync from existing Shortcut
Use the existing outer dictionary as text, Base64 encode without line breaks, URL encode, append to the app URL plus `#sync=`, open URL. Test with synthetic data first and confirm installed PWA and Safari share the intended records. Use recent 1–2 days if payload is large. Manual transfer is a fallback.

## Safety
No automated sleep restriction, diagnosis, drugs, or required bedtime. Recurrent sleepless nights or daytime impairment warrant professional care; avoid drowsy driving. General principles based on [NHLBI insomnia treatment](https://www.nhlbi.nih.gov/health/insomnia/treatment) and [AASM behavioral treatments guideline 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7853203/). This app does not deliver full CBT-I.

## Deployment
Static site, no backend, package manager or paid API required. Deploy to the existing GitHub Pages root. The new service worker version updates offline assets; close and reopen the installed app, and refresh online if the old version persists.
