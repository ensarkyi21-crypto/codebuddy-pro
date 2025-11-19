
# CodeBuddy Complete

Bu paket, aşağıdaki özellikleri hazırlar:
- Electron masaüstü uygulaması (Keytar ile API anahtarı saklama).
- Local LLM entegrasyonu için yardımcı script (Windows PowerShell) ve wrapper.
- electron-builder yapılandırması ile Windows .exe / installer oluşturma yeteneği.

## Önemli - Neyi burada yapamıyorum (sunucu kısıtları)
Bu ortamda **doğrudan exe oluşturup** sana gerçek bir Windows installer veremiyorum. Ancak proje tamamen hazır: gerekli paketler, build yapılandırması ve otomasyon scriptleri dahil. Bilgisayarında şu komutlarla .exe oluşturabilirsin (Windows):

1. Node.js ve npm kurulu olsun.
2. Git, CMake, Visual Studio Build Tools veya mingw gibi araçlar local-llm derleme için gerekli.
3. Terminal (PowerShell) aç, proje klasörüne git:
   ```
   npm install
   npm run dist-win
   ```
   electron-builder otomatik olarak installer (.exe via NSIS) oluşturacaktır.

## Yerel LLM Kurulumu
- `build_local_llm.ps1` scripti llama.cpp kopyasını indirip derlemeyi ve örnek bir model dosyası indirmeni kolaylaştırır. Script içindeki `sampleModelUrl` değerini gerçek bir GGML model URL'si ile değiştir.
- Modeller büyük olabilir (1-8 GB). Lisans ve kullanım koşullarını kontrol et.

## Güvenlik
- API anahtarınızı paylaşmayın. Keytar varsa anahtar güvenli şekilde saklanır.
- Üretilen kodları güvenlik açısından kontrol edin.

## Yardım
- İstersen bu paket üzerinde benim yerime `.exe` üretecek şekilde CI (GitHub Actions) yapılandırması ekleyebilirim — bu sayede ben uzaktan build edip sana exe verebilirim. İstersen şimdi GitHub Actions dosyası da ekleyeyim.

