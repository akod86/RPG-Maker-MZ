# RPG Maker MZ - Quest System Plugin

RPG Maker MZ için Türkçe destekli Quest (Görev) yönetim sistemi.

## 📦 Kurulum

1. `js/plugins/QuestSystem.js` dosyasını RPG Maker MZ projenizin `js/plugins/` klasörüne kopyalayın
2. RPG Maker MZ editöründe **Plugin Manager**'ı açın (F10)
3. **QuestSystem** pluginini etkinleştirin

## ✨ Adım 1 - Temel Özellikler

### Mevcut Özellikler:
- ✅ Quest ekleme
- ✅ Quest tamamlama
- ✅ Quest başarısız etme
- ✅ Quest durumu kontrolü
- ✅ Quest bilgilerini saklama/yükleme

### Quest Durumları:
- **0** - YOK (Quest eklenmemiş)
- **1** - AKTİF (Quest aktif)
- **2** - TAMAMLANDI (Quest tamamlandı)
- **3** - BAŞARISIZ (Quest başarısız)

## 🎮 Kullanım

### 1. Quest Eklemek

Event içinde **Plugin Command** kullanın:

```
Plugin Command: QuestSystem
Command: addQuest
Quest ID: 1
Quest İsmi: "Kurt Avı"
Açıklama: "Köyün dışında 5 kurt öldür"
```

### 2. Quest Durumunu Kontrol Etmek

```
Plugin Command: QuestSystem
Command: checkQuestStatus
Quest ID: 1
Variable ID: 10
```

Ardından **Conditional Branch** ile kontrol edin:
```
◆ Conditional Branch: Variable #0010 == 1
  ◆ Text: Quest aktif!
: Else
  ◆ Text: Quest henüz alınmadı.
: End
```

### 3. Quest Tamamlamak

```
Plugin Command: QuestSystem
Command: completeQuest
Quest ID: 1
```

Tamamlandığında oyuncuya mesaj gösterebilirsiniz:
```
◆ Text: "Kurt Avı" görevi tamamlandı!
```

### 4. Quest Başarısız Etmek

```
Plugin Command: QuestSystem
Command: failQuest
Quest ID: 1
```

## 📖 Örnek Senaryo

### Basit Bir Quest Akışı:

**Event 1: Köy Şefi (Quest Veren)**
```
◆ Text: Köyümüz kurtlar tarafından kuşatılmış!
◆ Text: 5 kurt öldürürsen sana ödül vereceğim.
◆ Plugin Command: addQuest
   Quest ID: 1
   İsim: "Kurt Avı"
   Açıklama: "5 kurt öldür"
◆ Switch: #0001 Quest1_Aktif = ON
```

**Event 2: Kurt Düşman Grubu**
```
◆ Battle: Troop #1 (Kurt x 2)
◆ If Win:
  ◆ Control Variables: #0020 Kurt Sayısı += 2
◆ End
```

**Event 3: Sayaç Kontrolü (Parallel Process)**
```
◆ Conditional Branch: Switch #0001 Quest1_Aktif == ON
  ◆ Conditional Branch: Variable #0020 Kurt Sayısı >= 5
    ◆ Plugin Command: completeQuest → Quest ID: 1
    ◆ Switch: #0001 Quest1_Aktif = OFF
    ◆ Switch: #0002 Quest1_Bitti = ON
    ◆ Text: "Kurt Avı" görevi tamamlandı! Köy şefiyle konuş.
  : End
: End
```

**Event 4: Köy Şefi (Ödül Verme)**
```
◆ Conditional Branch: Switch #0002 Quest1_Bitti == ON
  ◆ Text: Harika iş! İşte ödülün!
  ◆ Change Gold: +500
  ◆ Switch: #0002 Quest1_Bitti = OFF
: End
```

## 🔜 Gelecek Adımlar

### Adım 2: Quest UI/Menü
- Quest menüsü ekranı
- Aktif ve tamamlanan questlerin gösterimi

### Adım 3: Objectives (Alt Görevler)
- Her quest için alt hedefler
- "3/5 kurt öldür" gibi sayaç gösterimi

### Adım 4: Ödüller
- Otomatik ödül sistemi (altın, exp, item)

### Adım 5: İleri Özellikler
- Quest kategorileri
- Quest zincirleri
- Zaman sınırlı questler

## 🐛 Hata Ayıklama

**F8** tuşuna basarak Developer Console'u açın. Quest sistem mesajları konsola yazılır:

```
[Quest System] Quest eklendi: Kurt Avı (ID: 1)
[Quest System] Quest tamamlandı: Kurt Avı
```

## 📝 Notlar

- Quest verileri kayıt dosyasında saklanır
- Her quest benzersiz bir ID'ye sahip olmalıdır
- Aynı ID ile yeni quest eklerseniz eski quest üzerine yazılır

## 📄 Lisans

MIT License - Bu plugini istediğiniz gibi kullanabilir, değiştirebilir ve dağıtabilirsiniz.

---

**Geliştirici:** Claude
**Versiyon:** 1.0.0 (Adım 1)
**Tarih:** 2025-12-12
