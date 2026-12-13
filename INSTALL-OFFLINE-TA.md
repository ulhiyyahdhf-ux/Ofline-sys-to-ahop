# Bake Boss – இன்டர்நெட் இல்லாமல் பயன்படுத்த (Offline install guide)

## ஒருமுறை மட்டும் (இன்டர்நெட் உள்ள நேரத்தில்)
1. இந்த zip-இல் உள்ள **எல்லா கோப்புகளையும்** (index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png, .nojekyll) GitHub repository-யில் மீண்டும் upload செய்து Commit செய்யவும்.
2. போனில் **Chrome** (iPhone-இல் **Safari**) திறந்து உங்கள் GitHub Pages முகவரியை (https://…github.io/…) திறக்கவும்.
3. பக்கம் முழுமையாக load ஆகும் வரை காத்திருக்கவும். சில விநாடிகளில் **"Offline ready ✓"** என்ற செய்தி வரும். வரவில்லையெனில் பக்கத்தை ஒருமுறை Refresh செய்து 10 விநாடி காத்திருக்கவும்.
4. Android: Chrome ⋮ மெனு → **Install app** (அல்லது Add to Home screen → **Install**) → Install.
   iPhone: Safari Share பட்டன் → **Add to Home Screen** → Add.
5. இப்போது Home screen-இல் Bake Boss ஐகான் வரும்.

## சோதனை
- Wi-Fi மற்றும் Mobile data இரண்டையும் அணைக்கவும் (Airplane mode).
- Home screen ஐகானைத் தொட்டுத் திறக்கவும். PIN திரை வந்தால் offline தயார்.

## புதிய பதிப்பு upload செய்த பிறகு
- இன்டர்நெட் உள்ளபோது ஆப்பைத் திறந்து மூடி, மீண்டும் ஒருமுறை திறக்கவும் (புதிய பதிப்பு பின்னணியில் பதிவிறக்கமாகி, இரண்டாவது திறப்பில் தெரியும்).
- sw.js-இல் `const V='bb-v7'` என்ற எண்ணை ஒவ்வொரு புதிய பதிப்புக்கும் உயர்த்தினால் (bb-v8, bb-v9 …) புதுப்பிப்பு நம்பகமாக நடக்கும்.

## முக்கியம்
- உங்கள் தகவல்கள் போனிலேயே (PIN-ஆல் encrypt செய்யப்பட்டு) சேமிக்கப்படும்; இன்டர்நெட் தேவையில்லை.
- Browser-இன் "Clear site data / Clear storage" செய்தாலோ ஆப்பை uninstall செய்தாலோ தகவல்கள் அழியலாம். Settings > Encrypted backup மூலம் அடிக்கடி backup எடுத்து வைக்கவும்.
- ஆப் மூடியிருக்கும்போது Note reminder notification வருவது சாதனத்தைப் பொறுத்தது; ஆப் திறந்திருந்தால் உறுதியாக வரும்.
- Share/Import கோப்புகளை அனுப்ப மட்டும் வேறு வழி (WhatsApp, Bluetooth, Files) தேவை; ஆப்பே இன்டர்நெட் கேட்காது.
