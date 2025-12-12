//=============================================================================
// RPG Maker MZ - Quest System
//=============================================================================

/*:
 * @target MZ
 * @plugindesc Quest yönetim sistemi - Adım 1: Temel Yapı
 * @author Claude
 * @url https://github.com/akod86/RPG-Maker-MZ
 *
 * @help QuestSystem.js
 *
 * Bu plugin RPG Maker MZ için basit bir quest sistemi sağlar.
 *
 * ============================================================================
 * ADIM 1 ÖZELLİKLERİ:
 * ============================================================================
 * - Quest ekleme, tamamlama, başarısız etme
 * - Quest durumu kontrolü
 * - Quest bilgilerini saklama
 *
 * ============================================================================
 * PLUGIN KOMUTLARI:
 * ============================================================================
 *
 * addQuest
 *   - Quest ID: Questin benzersiz numarası (örn: 1, 2, 3)
 *   - Quest İsmi: Questin adı (örn: "Kurt Avı")
 *   - Açıklama: Quest açıklaması (örn: "5 kurt öldür")
 *
 * completeQuest
 *   - Quest ID: Tamamlanacak questin ID'si
 *
 * failQuest
 *   - Quest ID: Başarısız edilecek questin ID'si
 *
 * checkQuestStatus
 *   - Quest ID: Kontrol edilecek questin ID'si
 *   - Variable ID: Sonucun kaydedileceği değişken
 *     (0 = yok, 1 = aktif, 2 = tamamlandı, 3 = başarısız)
 *
 * ============================================================================
 * KULLANIM ÖRNEĞİ:
 * ============================================================================
 * Event içinde Plugin Command kullanarak:
 *
 * 1. Quest ekle:
 *    addQuest → ID: 1, İsim: "İlk Görev", Açıklama: "Köy şefini bul"
 *
 * 2. Quest durumunu kontrol et:
 *    checkQuestStatus → Quest ID: 1, Variable ID: 10
 *    Conditional Branch: Variable #10 == 1 (aktif ise)
 *
 * 3. Quest'i tamamla:
 *    completeQuest → Quest ID: 1
 *
 * ============================================================================
 *
 * @command addQuest
 * @text Quest Ekle
 * @desc Yeni bir quest ekler
 *
 * @arg questId
 * @text Quest ID
 * @type number
 * @min 1
 * @desc Questin benzersiz ID numarası
 * @default 1
 *
 * @arg questName
 * @text Quest İsmi
 * @type string
 * @desc Questin adı
 * @default Yeni Quest
 *
 * @arg description
 * @text Açıklama
 * @type string
 * @desc Quest açıklaması
 * @default Quest açıklaması buraya yazılır
 *
 * @command completeQuest
 * @text Quest Tamamla
 * @desc Bir quest'i tamamlanmış olarak işaretler
 *
 * @arg questId
 * @text Quest ID
 * @type number
 * @min 1
 * @desc Tamamlanacak questin ID'si
 * @default 1
 *
 * @command failQuest
 * @text Quest Başarısız
 * @desc Bir quest'i başarısız olarak işaretler
 *
 * @arg questId
 * @text Quest ID
 * @type number
 * @min 1
 * @desc Başarısız edilecek questin ID'si
 * @default 1
 *
 * @command checkQuestStatus
 * @text Quest Durumu Kontrol Et
 * @desc Bir questin durumunu kontrol eder ve değişkene kaydeder
 *
 * @arg questId
 * @text Quest ID
 * @type number
 * @min 1
 * @desc Kontrol edilecek questin ID'si
 * @default 1
 *
 * @arg variableId
 * @text Değişken ID
 * @type variable
 * @desc Sonucun kaydedileceği değişken (0=yok, 1=aktif, 2=tamamlandı, 3=başarısız)
 * @default 1
 */

(() => {
    'use strict';

    const pluginName = 'QuestSystem';

    //=========================================================================
    // Quest Veri Yapısı
    //=========================================================================

    // Quest durumları
    const QuestStatus = {
        NONE: 0,
        ACTIVE: 1,
        COMPLETED: 2,
        FAILED: 3
    };

    // Game_System'e quest verilerini saklamak için alan ekle
    const _Game_System_initialize = Game_System.prototype.initialize;
    Game_System.prototype.initialize = function() {
        _Game_System_initialize.call(this);
        this.initQuestSystem();
    };

    Game_System.prototype.initQuestSystem = function() {
        this._quests = this._quests || {};
    };

    // Quest ekleme
    Game_System.prototype.addQuest = function(questId, questName, description) {
        this.initQuestSystem();

        this._quests[questId] = {
            id: questId,
            name: questName,
            description: description,
            status: QuestStatus.ACTIVE,
            startDate: new Date().toISOString()
        };

        console.log(`[Quest System] Quest eklendi: ${questName} (ID: ${questId})`);
    };

    // Quest tamamlama
    Game_System.prototype.completeQuest = function(questId) {
        this.initQuestSystem();

        if (this._quests[questId]) {
            this._quests[questId].status = QuestStatus.COMPLETED;
            this._quests[questId].completedDate = new Date().toISOString();
            console.log(`[Quest System] Quest tamamlandı: ${this._quests[questId].name}`);
        } else {
            console.warn(`[Quest System] Quest bulunamadı: ID ${questId}`);
        }
    };

    // Quest başarısız etme
    Game_System.prototype.failQuest = function(questId) {
        this.initQuestSystem();

        if (this._quests[questId]) {
            this._quests[questId].status = QuestStatus.FAILED;
            this._quests[questId].failedDate = new Date().toISOString();
            console.log(`[Quest System] Quest başarısız: ${this._quests[questId].name}`);
        } else {
            console.warn(`[Quest System] Quest bulunamadı: ID ${questId}`);
        }
    };

    // Quest durumu kontrol et
    Game_System.prototype.getQuestStatus = function(questId) {
        this.initQuestSystem();

        if (this._quests[questId]) {
            return this._quests[questId].status;
        }
        return QuestStatus.NONE;
    };

    // Quest bilgisi al
    Game_System.prototype.getQuest = function(questId) {
        this.initQuestSystem();
        return this._quests[questId] || null;
    };

    // Tüm questleri al
    Game_System.prototype.getAllQuests = function() {
        this.initQuestSystem();
        return this._quests;
    };

    // Aktif questleri al
    Game_System.prototype.getActiveQuests = function() {
        this.initQuestSystem();
        const activeQuests = {};

        for (let questId in this._quests) {
            if (this._quests[questId].status === QuestStatus.ACTIVE) {
                activeQuests[questId] = this._quests[questId];
            }
        }

        return activeQuests;
    };

    // Tamamlanan questleri al
    Game_System.prototype.getCompletedQuests = function() {
        this.initQuestSystem();
        const completedQuests = {};

        for (let questId in this._quests) {
            if (this._quests[questId].status === QuestStatus.COMPLETED) {
                completedQuests[questId] = this._quests[questId];
            }
        }

        return completedQuests;
    };

    //=========================================================================
    // Plugin Commands
    //=========================================================================

    PluginManager.registerCommand(pluginName, 'addQuest', args => {
        const questId = Number(args.questId);
        const questName = String(args.questName);
        const description = String(args.description);

        $gameSystem.addQuest(questId, questName, description);
    });

    PluginManager.registerCommand(pluginName, 'completeQuest', args => {
        const questId = Number(args.questId);
        $gameSystem.completeQuest(questId);
    });

    PluginManager.registerCommand(pluginName, 'failQuest', args => {
        const questId = Number(args.questId);
        $gameSystem.failQuest(questId);
    });

    PluginManager.registerCommand(pluginName, 'checkQuestStatus', args => {
        const questId = Number(args.questId);
        const variableId = Number(args.variableId);

        const status = $gameSystem.getQuestStatus(questId);
        $gameVariables.setValue(variableId, status);

        console.log(`[Quest System] Quest ${questId} durumu: ${status} (Değişken ${variableId})`);
    });

})();
