# -*- coding: utf-8 -*-
"""v28.1 语言包：新增六种语言的发布说明键（覆盖全部 11 种语言）"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

V281 = {
    "zh-CN": {
        "version_v281": "28.1",
        "wn281_title": "28.1 有什么新功能",
        "wn_desc281": "新增 en-GB、fr-FR、de-DE、es-ES、pt-BR、zh-HK 六种语言，语言按钮总数达到 11 种。",
        "wn_v281": "LANGUAGE EXPANSION",
        "wn281_locales": "六种新语言",
        "wn281_locales_d": "顶部语言栏现在提供 11 种语言；新语言包含完整键覆盖与核心界面本地化词条。",
        "wn281_fallback": "一致的语言体验",
        "wn281_fallback_d": "未单独翻译的长尾条目会沿用英文或繁体中文基线，保证界面不出现缺键。",
        "welcome_body_v281": "安装已完成。28.1 新增六种语言：English (UK)、Français、Deutsch、Español、Português (BR) 与繁體中文 (香港)。"
    },
    "zh-TW": {
        "version_v281": "28.1",
        "wn281_title": "28.1 有什麼新功能",
        "wn_desc281": "新增 en-GB、fr-FR、de-DE、es-ES、pt-BR、zh-HK 六種語言，語言按鈕總數達到 11 種。",
        "wn_v281": "LANGUAGE EXPANSION",
        "wn281_locales": "六種新語言",
        "wn281_locales_d": "頂部語言列現在提供 11 種語言；新語言包含完整鍵覆蓋與核心介面本地化詞條。",
        "wn281_fallback": "一致的語言體驗",
        "wn281_fallback_d": "未單獨翻譯的長尾條目會沿用英文或繁體中文基準，保證介面不出現缺鍵。",
        "welcome_body_v281": "安裝已完成。28.1 新增六種語言：English (UK)、Français、Deutsch、Español、Português (BR) 與繁體中文 (香港)。"
    },
    "en-US": {
        "version_v281": "28.1",
        "wn281_title": "What's new in 28.1",
        "wn_desc281": "Adds six locales: en-GB, fr-FR, de-DE, es-ES, pt-BR and zh-HK, bringing the language switcher to 11 options.",
        "wn_v281": "LANGUAGE EXPANSION",
        "wn281_locales": "Six new locales",
        "wn281_locales_d": "The language bar now offers 11 options; the new locales include full key coverage and localized core UI strings.",
        "wn281_fallback": "Consistent language experience",
        "wn281_fallback_d": "Long-tail strings without a dedicated translation fall back to the English or Traditional Chinese base, so no key is ever missing.",
        "welcome_body_v281": "Setup is complete. 28.1 adds six locales: English (UK), Français, Deutsch, Español, Português (BR) and 繁體中文 (香港)."
    },
    "ja-JP": {
        "version_v281": "28.1",
        "wn281_title": "28.1 の新機能",
        "wn_desc281": "en-GB、fr-FR、de-DE、es-ES、pt-BR、zh-HK の 6 言語を追加し、言語ボタンは 11 種類になりました。",
        "wn_v281": "LANGUAGE EXPANSION",
        "wn281_locales": "6 つの新しい言語",
        "wn281_locales_d": "上部の言語バーに 11 種類の言語を表示します。新しい言語は全キーを網羅し、主要 UI 文字列をローカライズしています。",
        "wn281_fallback": "一貫した言語体験",
        "wn281_fallback_d": "個別翻訳のない細部の文字列は英語または繁体中国語の基底にフォールバックし、欠落キーは発生しません。",
        "welcome_body_v281": "インストールが完了しました。28.1 では 6 言語を追加しました：English (UK)、Français、Deutsch、Español、Português (BR)、繁體中文 (香港)。"
    },
    "ko-KR": {
        "version_v281": "28.1",
        "wn281_title": "28.1의 새로운 기능",
        "wn_desc281": "en-GB, fr-FR, de-DE, es-ES, pt-BR, zh-HK 6개 언어를 추가해 언어 버튼이 11개가 되었습니다.",
        "wn_v281": "LANGUAGE EXPANSION",
        "wn281_locales": "6개의 새 언어",
        "wn281_locales_d": "상단 언어 표시줄에 11개 언어가 표시됩니다. 새 언어는 모든 키를 포함하며 주요 UI 문자열이 현지화되었습니다.",
        "wn281_fallback": "일관된 언어 경험",
        "wn281_fallback_d": "별도 번역이 없는 세부 문자열은 영어 또는 번체 중국어 기준으로 대체되어 누락 키가 없습니다.",
        "welcome_body_v281": "설치가 완료되었습니다. 28.1에서 6개 언어를 추가했습니다: English (UK), Français, Deutsch, Español, Português (BR), 繁體中文 (香港)."
    },
    "en-GB": {
        "version_v281": "28.1",
        "wn281_title": "What's new in 28.1",
        "wn_desc281": "Adds six locales: en-GB, fr-FR, de-DE, es-ES, pt-BR and zh-HK, bringing the language switcher to 11 options.",
        "wn_v281": "LANGUAGE EXPANSION",
        "wn281_locales": "Six new locales",
        "wn281_locales_d": "The language bar now offers 11 options; the new locales include full key coverage and localised core UI strings.",
        "wn281_fallback": "Consistent language experience",
        "wn281_fallback_d": "Long-tail strings without a dedicated translation fall back to the English or Traditional Chinese base, so no key is ever missing.",
        "welcome_body_v281": "Setup is complete. 28.1 adds six locales: English (UK), Français, Deutsch, Español, Português (BR) and 繁體中文 (香港)."
    },
    "fr-FR": {
        "version_v281": "28.1",
        "wn281_title": "Nouveautés de 28.1",
        "wn_desc281": "Ajout de six langues : en-GB, fr-FR, de-DE, es-ES, pt-BR et zh-HK. Le sélecteur de langue propose désormais 11 options.",
        "wn_v281": "EXTENSION DES LANGUES",
        "wn281_locales": "Six nouvelles langues",
        "wn281_locales_d": "La barre de langue propose maintenant 11 options ; les nouvelles langues couvrent toutes les clés et localisent l'interface principale.",
        "wn281_fallback": "Une expérience cohérente",
        "wn281_fallback_d": "Les chaînes secondaires sans traduction dédiée reprennent la base anglaise ou chinoise traditionnelle : aucune clé ne manque.",
        "welcome_body_v281": "Installation terminée. 28.1 ajoute six langues : English (UK), Français, Deutsch, Español, Português (BR) et 繁體中文 (香港)."
    },
    "de-DE": {
        "version_v281": "28.1",
        "wn281_title": "Neuigkeiten in 28.1",
        "wn_desc281": "Sechs neue Sprachen hinzugefügt: en-GB, fr-FR, de-DE, es-ES, pt-BR und zh-HK. Die Sprachauswahl bietet jetzt 11 Optionen.",
        "wn_v281": "SPRACHERWEITERUNG",
        "wn281_locales": "Sechs neue Sprachen",
        "wn281_locales_d": "Die Sprachleiste bietet nun 11 Optionen; die neuen Sprachen decken alle Schlüssel ab und lokalisieren die wichtigsten Oberflächentexte.",
        "wn281_fallback": "Einheitliche Spracherfahrung",
        "wn281_fallback_d": "Nicht eigens übersetzte Randtexte greifen auf die englische bzw. traditionell-chinesische Basis zurück, sodass kein Schlüssel fehlt.",
        "welcome_body_v281": "Installation abgeschlossen. 28.1 fügt sechs Sprachen hinzu: English (UK), Français, Deutsch, Español, Português (BR) und 繁體中文 (香港)."
    },
    "es-ES": {
        "version_v281": "28.1",
        "wn281_title": "Novedades de 28.1",
        "wn_desc281": "Se añaden seis idiomas: en-GB, fr-FR, de-DE, es-ES, pt-BR y zh-HK. El selector de idioma ofrece ahora 11 opciones.",
        "wn_v281": "AMPLIACIÓN DE IDIOMAS",
        "wn281_locales": "Seis idiomas nuevos",
        "wn281_locales_d": "La barra de idiomas ofrece ahora 11 opciones; los idiomas nuevos cubren todas las claves y localizan la interfaz principal.",
        "wn281_fallback": "Experiencia de idioma coherente",
        "wn281_fallback_d": "Las cadenas secundarias sin traducción específica usan la base en inglés o chino tradicional, por lo que no falta ninguna clave.",
        "welcome_body_v281": "Instalación completada. 28.1 añade seis idiomas: English (UK), Français, Deutsch, Español, Português (BR) y 繁體中文 (香港)."
    },
    "pt-BR": {
        "version_v281": "28.1",
        "wn281_title": "Novidades do 28.1",
        "wn_desc281": "Adiciona seis idiomas: en-GB, fr-FR, de-DE, es-ES, pt-BR e zh-HK. O seletor de idioma agora tem 11 opções.",
        "wn_v281": "EXPANSÃO DE IDIOMAS",
        "wn281_locales": "Seis novos idiomas",
        "wn281_locales_d": "A barra de idiomas agora oferece 11 opções; os novos idiomas cobrem todas as chaves e localizam a interface principal.",
        "wn281_fallback": "Experiência de idioma consistente",
        "wn281_fallback_d": "Textos secundários sem tradução dedicada usam a base em inglês ou chinês tradicional, garantindo que nenhuma chave falte.",
        "welcome_body_v281": "Instalação concluída. O 28.1 adiciona seis idiomas: English (UK), Français, Deutsch, Español, Português (BR) e 繁體中文 (香港)."
    },
    "zh-HK": {
        "version_v281": "28.1",
        "wn281_title": "28.1 有咩新功能",
        "wn_desc281": "新增 en-GB、fr-FR、de-DE、es-ES、pt-BR、zh-HK 六種語言，語言按鈕總數達到 11 種。",
        "wn_v281": "LANGUAGE EXPANSION",
        "wn281_locales": "六種新語言",
        "wn281_locales_d": "頂部語言列而家提供 11 種語言；新語言包含完整鍵覆蓋同核心介面本地化詞條。",
        "wn281_fallback": "一致嘅語言體驗",
        "wn281_fallback_d": "未單獨翻譯嘅長尾條目會沿用英文或繁體中文基準，保證介面唔會出現缺鍵。",
        "welcome_body_v281": "安裝已完成。28.1 新增六種語言：English (UK)、Français、Deutsch、Español、Português (BR) 同繁體中文 (香港)。"
    }
}


def apply():
    for code, data in V281.items():
        path = os.path.join(BASE, code + '.json')
        if not os.path.isfile(path):
            continue
        with io.open(path, 'r', encoding='utf-8') as f:
            cur = json.load(f)
        cur.update(data)
        with io.open(path, 'w', encoding='utf-8') as f:
            f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))


if __name__ == '__main__':
    apply()
