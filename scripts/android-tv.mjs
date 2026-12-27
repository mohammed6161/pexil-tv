// Turns the Capacitor Android project into a phone + tablet + Android TV / Google TV / Fire TV app.
import fs from "node:fs";
const mf = "android/app/src/main/AndroidManifest.xml";
if (!fs.existsSync(mf)) { console.error("شغّل أولاً: npx cap add android"); process.exit(1); }
let x = fs.readFileSync(mf, "utf8");
const feat = '<uses-feature android:name="android.software.leanback" android:required="false" />\n    <uses-feature android:name="android.hardware.touchscreen" android:required="false" />';
if (!x.includes("android.software.leanback")) x = x.replace(/<application/, feat + "\n\n    <application");
if (!x.includes("android:banner")) x = x.replace(/<application/, '<application android:banner="@drawable/tv_banner"');
if (!x.includes("LEANBACK_LAUNCHER")) x = x.replace(/<category android:name="android.intent.category.LAUNCHER" \/>/, '<category android:name="android.intent.category.LAUNCHER" />\n                <category android:name="android.intent.category.LEANBACK_LAUNCHER" />');
// keep playback alive across rotation / keyboard / TV mode switches
x = x.replace(/android:configChanges="[^"]*"/, 'android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode|navigation"');
fs.writeFileSync(mf, x);
fs.mkdirSync("android/app/src/main/res/drawable", { recursive: true });
fs.copyFileSync("resources/tv-banner.png", "android/app/src/main/res/drawable/tv_banner.png");
const g = "android/app/build.gradle";
if (fs.existsSync(g)) {
  let s = fs.readFileSync(g, "utf8");
  s = s.replace(/versionCode \d+/, "versionCode 10000").replace(/versionName "[^"]*"/, 'versionName "1.0.0"');
  if (!s.includes("signingConfigs {") ) s = s.replace(/buildTypes \{/, `signingConfigs {
        release {
            if (System.getenv("ANDROID_KEYSTORE_PATH")) {
                storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))
                storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
                keyAlias System.getenv("ANDROID_KEY_ALIAS")
                keyPassword System.getenv("ANDROID_KEY_PASSWORD")
            }
        }
    }
    buildTypes {`).replace(/release \{\s*minifyEnabled false/, 'release {\n            if (System.getenv("ANDROID_KEYSTORE_PATH")) signingConfig signingConfigs.release\n            minifyEnabled false');
  fs.writeFileSync(g, s);
}
console.log("Android TV جاهز: لانشر التلفاز + البانر + التحكم بالريموت");
