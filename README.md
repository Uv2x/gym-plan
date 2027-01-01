# جدولي الرياضي - My Gym Plan

تطبيق جدول 5 أيام + هاندستاند، عربي وإنجليزي، مع 3D لكل الـ 27 تمرين ويعمل بدون إنترنت.
5-day plan + handstand, in Arabic and English, with 3D for all 27 exercises. Works offline.

**App: https://uv2x.github.io/gym-plan/**

- `www/`: the app. The plan, exercises and dates are in `www/data.js`.
- `npx serve www`: run it on a computer (3D needs a server).
- `bash deploy.sh`: publish committed changes in `www/`.
- **Actions > Build Android APK > Run workflow**: build an APK.

3D player, bodies and movements: [TalktoFit 3D Exercises](https://github.com/cihataykas/talktofit-3d-exercises) (MIT). Machines: gym3d (MIT). See `www/3d/LICENSES.txt`.
