# -*- coding: utf-8 -*-
"""34.0 Beta 3 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v34b3':'34.0 β3','wn34b3_title':'Nouveautés de 34.0 Beta 3','wn_desc34b3':'34.0 Beta 3 : Paramètres complétés et icônes vectorielles Windows 11 de style Fluent pour les applications courantes.',
  'wn_v34b3':'FLUENT ICONS & SETTINGS','wn34b3_icons':'Icônes Fluent 11','wn34b3_icons_d':'Explorer, Edge, Paramètres, Store, Courrier, Photos, Calculatrice et plus utilisent désormais des icônes vectorielles de style Fluent ; aucun binaire Microsoft n’est inclus.',
  'wn34b3_settings':'Paramètres complétés','wn34b3_settings_d':'Entrée de diagnostic et changement de matériau corrigés ; les pages Bluetooth, Réseau, Applications et Compte ont désormais des interrupteurs fonctionnels.',
  'welcome_body_v34b3':'Installation terminée. 34.0 Beta 3 : paramètres complétés et icônes de style Fluent.'},
 'de-DE': {
  'version_v34b3':'34.0 β3','wn34b3_title':'Neuigkeiten in 34.0 Beta 3','wn_desc34b3':'34.0 Beta 3: Einstellungen vervollständigt und häufige Apps mit Fluent-artigen Windows-11-Vektoricons.',
  'wn_v34b3':'FLUENT ICONS & SETTINGS','wn34b3_icons':'Fluent 11-Icons','wn34b3_icons_d':'Explorer, Edge, Einstellungen, Store, Mail, Fotos, Rechner und mehr nutzen nun Fluent-artige Vektoricons; keine Microsoft-Binärdateien enthalten.',
  'wn34b3_settings':'Einstellungen vervollständigt','wn34b3_settings_d':'Diagnose-Eintritt und Materialwechsel behoben; Bluetooth, Netzwerk, Apps und Konto haben jetzt funktionierende Schalter.',
  'welcome_body_v34b3':'Installation abgeschlossen. 34.0 Beta 3: Einstellungen vervollständigt und Fluent-Icons.'},
 'es-ES': {
  'version_v34b3':'34.0 β3','wn34b3_title':'Novedades de 34.0 Beta 3','wn_desc34b3':'34.0 Beta 3: Ajustes completados y aplicaciones comunes con iconos vectoriales de Windows 11 estilo Fluent.',
  'wn_v34b3':'FLUENT ICONS & SETTINGS','wn34b3_icons':'Iconos Fluent 11','wn34b3_icons_d':'Explorador, Edge, Ajustes, Tienda, Correo, Fotos, Calculadora y más usan iconos vectoriales estilo Fluent; no se incluyen binarios de Microsoft.',
  'wn34b3_settings':'Ajustes completados','wn34b3_settings_d':'Corregida la entrada de diagnóstico y el cambio de material; Bluetooth, Red, Aplicaciones y Cuenta tienen interruptores funcionales.',
  'welcome_body_v34b3':'Instalación completada. 34.0 Beta 3: ajustes completados e iconos estilo Fluent.'},
 'pt-BR': {
  'version_v34b3':'34.0 β3','wn34b3_title':'Novidades do 34.0 Beta 3','wn_desc34b3':'34.0 Beta 3: Configurações concluídas e apps comuns usando ícones vetoriais do Windows 11 em estilo Fluent.',
  'wn_v34b3':'FLUENT ICONS & SETTINGS','wn34b3_icons':'Ícones Fluent 11','wn34b3_icons_d':'Explorador, Edge, Configurações, Loja, Email, Fotos, Calculadora e mais usam ícones vetoriais estilo Fluent; nenhum binário da Microsoft é incluído.',
  'wn34b3_settings':'Configurações concluídas','wn34b3_settings_d':'Entrada de diagnóstico e troca de material corrigidas; Bluetooth, Rede, Aplicativos e Conta agora têm interruptores funcionais.',
  'welcome_body_v34b3':'Instalação concluída. 34.0 Beta 3: configurações concluídas e ícones estilo Fluent.'},
 'zh-HK': {
  'version_v34b3':'34.0 β3','wn34b3_title':'34.0 Beta 3 有咩新功能','wn_desc34b3':'34.0 Beta 3：設定全面補全，常用應用程式換成 Fluent 風格 Windows 11 向量圖示。',
  'wn_v34b3':'FLUENT ICONS & SETTINGS','wn34b3_icons':'Fluent 11 圖示','wn34b3_icons_d':'檔案總管、Edge、設定、商店、郵件、相片、計算器等常用應用程式換成 Fluent 風格向量圖示；不引入微軟二進位素材。',
  'wn34b3_settings':'設定全面補全','wn34b3_settings_d':'修復診斷入口同材質切換；藍牙、網路、應用程式、帳戶頁面而家都有可用嘅開關。',
  'welcome_body_v34b3':'安裝已完成。34.0 Beta 3：設定全面補全，應用程式圖示換成 Fluent 風格。'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v34b3_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
