# -*- coding: utf-8 -*-
"""v32.0 二阶段本地化：六种新语言的 Aero 2.0 词条。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

LOCAL = {
    'fr-FR': {
        'version_v32': '32.0', 'wn32_title': 'Nouveautés de 32.0', 'wn_desc32': '32.0 apporte Aero 2.0 : quatre matériaux, teinte d’accent et détails de fenêtres plus visibles.',
        'wn_v32': 'AERO 2.0', 'wn32_materials': 'Quatre matériaux', 'wn32_materials_d': 'Verre, Acrylique, Mica et Uni se changent dans Personnalisation ; barre, Démarrer, notifications et fenêtres suivent.',
        'wn32_studio': 'Studio Aero', 'wn32_studio_d': 'Prévoyez les matériaux en direct, réglez la teinte et la lueur, et inspectez boutons, pilules et fenêtres.',
        'welcome_body_v32': 'Installation terminée. 32.0 apporte Aero 2.0 : quatre matériaux et le Studio Aero.',
        'set_aero_mode': 'Matériau Aero', 'set_aero_mode_desc': 'Choisir l’apparence des fenêtres et volets.',
        'v32_mode_glass': 'Verre', 'v32_mode_acrylic': 'Acrylique', 'v32_mode_mica': 'Mica', 'v32_mode_solid': 'Uni',
        'v32_desc_glass': 'Verre transparent et flou fort', 'v32_desc_acrylic': 'Translucidité douce et flou doux', 'v32_desc_mica': 'Teinte du fond et flou léger', 'v32_desc_solid': 'Opaque, sans flou',
        'app_aerostudio': 'Studio Aero', 'v32_studio_sub': 'Voir et régler les matériaux Aero 2.0 en direct.', 'v32_materials': 'Aperçu des matériaux',
        'v32_tune': 'Réglage', 'v32_tint': 'Intensité de la teinte', 'v32_glow': 'Lueur d’accent', 'v32_samples': 'Éléments visuels',
        'v32_sample_window': 'Fenêtre matériau', 'v32_sample_window_d': 'Carte de fenêtre en acrylique', 'v32_sample_pill': 'Pilule en verre', 'v32_sample_button': 'Bouton principal',
        'v32_act_glass': 'Passer en Verre', 'v32_act_mica': 'Passer en Mica',
    },
    'de-DE': {
        'version_v32': '32.0', 'wn32_title': 'Neuigkeiten in 32.0', 'wn_desc32': '32.0 bringt Aero 2.0: vier Materialien, Akzentfärbung und sichtbarere Fensterdetails.',
        'wn_v32': 'AERO 2.0', 'wn32_materials': 'Vier Materialien', 'wn32_materials_d': 'Glas, Acryl, Mica und Massiv lassen sich in der Personalisierung umschalten; Taskleiste, Start, Benachrichtigungen und Fenster folgen.',
        'wn32_studio': 'Aero-Studio', 'wn32_studio_d': 'Materialien live ansehen, Akzent und Glühen anpassen und Schaltflächen, Pillen und Fenster prüfen.',
        'welcome_body_v32': 'Installation abgeschlossen. 32.0 bringt Aero 2.0: vier Materialien und das Aero-Studio.',
        'set_aero_mode': 'Aero-Material', 'set_aero_mode_desc': 'Aussehen von Fenstern und Flyouts wählen.',
        'v32_mode_glass': 'Glas', 'v32_mode_acrylic': 'Acryl', 'v32_mode_mica': 'Mica', 'v32_mode_solid': 'Massiv',
        'v32_desc_glass': 'Klares Glas und starker Weichzeichner', 'v32_desc_acrylic': 'Sanfte Transluzenz und Weichzeichnung', 'v32_desc_mica': 'Hintergrundfarbe und leichte Unschärfe', 'v32_desc_solid': 'Deckend, keine Unschärfe',
        'app_aerostudio': 'Aero-Studio', 'v32_studio_sub': 'Aero 2.0-Materialien live ansehen und anpassen.', 'v32_materials': 'Materialvorschau',
        'v32_tune': 'Anpassen', 'v32_tint': 'Färbungsstärke', 'v32_glow': 'Akzentglühen', 'v32_samples': 'Visuelle Elemente',
        'v32_sample_window': 'Materialfenster', 'v32_sample_window_d': 'Fensterkarte mit Acryl-Material', 'v32_sample_pill': 'Glas-Pille', 'v32_sample_button': 'Primärschaltfläche',
        'v32_act_glass': 'Zu Glas wechseln', 'v32_act_mica': 'Zu Mica wechseln',
    },
    'es-ES': {
        'version_v32': '32.0', 'wn32_title': 'Novedades de 32.0', 'wn_desc32': '32.0 trae Aero 2.0: cuatro materiales, tinte de acento y detalles de ventanas más visibles.',
        'wn_v32': 'AERO 2.0', 'wn32_materials': 'Cuatro materiales', 'wn32_materials_d': 'Vidrio, Acrílico, Mica y Sólido se cambian en Personalización; barra, Inicio, notificaciones y ventanas cambian juntos.',
        'wn32_studio': 'Estudio Aero', 'wn32_studio_d': 'Previsualiza materiales en vivo, ajusta el tinte y el brillo, e inspecciona botones, píldoras y ventanas.',
        'welcome_body_v32': 'Instalación completada. 32.0 trae Aero 2.0: cuatro materiales y Estudio Aero.',
        'set_aero_mode': 'Material Aero', 'set_aero_mode_desc': 'Elige la apariencia de ventanas y paneles.',
        'v32_mode_glass': 'Vidrio', 'v32_mode_acrylic': 'Acrílico', 'v32_mode_mica': 'Mica', 'v32_mode_solid': 'Sólido',
        'v32_desc_glass': 'Vidrio transparente y desenfoque fuerte', 'v32_desc_acrylic': 'Translucidez suave y desenfoque suave', 'v32_desc_mica': 'Tono del fondo y desenfoque ligero', 'v32_desc_solid': 'Opaco, sin desenfoque',
        'app_aerostudio': 'Estudio Aero', 'v32_studio_sub': 'Mira y ajusta los materiales Aero 2.0 en vivo.', 'v32_materials': 'Vista previa de materiales',
        'v32_tune': 'Ajustar', 'v32_tint': 'Intensidad del tinte', 'v32_glow': 'Brillo de acento', 'v32_samples': 'Muestras visuales',
        'v32_sample_window': 'Ventana de material', 'v32_sample_window_d': 'Tarjeta de ventana con material acrílico', 'v32_sample_pill': 'Píldora de vidrio', 'v32_sample_button': 'Botón principal',
        'v32_act_glass': 'Cambiar a Vidrio', 'v32_act_mica': 'Cambiar a Mica',
    },
    'pt-BR': {
        'version_v32': '32.0', 'wn32_title': 'Novidades do 32.0', 'wn_desc32': '32.0 traz o Aero 2.0: quatro materiais, tingimento de destaque e detalhes de janela mais visíveis.',
        'wn_v32': 'AERO 2.0', 'wn32_materials': 'Quatro materiais', 'wn32_materials_d': 'Vidro, Acrílico, Mica e Sólido podem ser trocados em Personalização; barra, Início, notificações e janelas mudam juntos.',
        'wn32_studio': 'Estúdio Aero', 'wn32_studio_d': 'Visualize materiais ao vivo, ajuste o tingimento e o brilho e inspecione botões, pílulas e janelas.',
        'welcome_body_v32': 'Instalação concluída. 32.0 traz o Aero 2.0: quatro materiais e o Estúdio Aero.',
        'set_aero_mode': 'Material Aero', 'set_aero_mode_desc': 'Escolha a aparência de janelas e painéis.',
        'v32_mode_glass': 'Vidro', 'v32_mode_acrylic': 'Acrílico', 'v32_mode_mica': 'Mica', 'v32_mode_solid': 'Sólido',
        'v32_desc_glass': 'Vidro transparente e desfoque forte', 'v32_desc_acrylic': 'Translucidez suave e desfoque suave', 'v32_desc_mica': 'Tom do papel e desfoque leve', 'v32_desc_solid': 'Opaco, sem desfoque',
        'app_aerostudio': 'Estúdio Aero', 'v32_studio_sub': 'Veja e ajuste os materiais Aero 2.0 ao vivo.', 'v32_materials': 'Prévia dos materiais',
        'v32_tune': 'Ajustar', 'v32_tint': 'Intensidade do tingimento', 'v32_glow': 'Brilho de destaque', 'v32_samples': 'Amostras visuais',
        'v32_sample_window': 'Janela de material', 'v32_sample_window_d': 'Cartão de janela com material acrílico', 'v32_sample_pill': 'Pílula de vidro', 'v32_sample_button': 'Botão principal',
        'v32_act_glass': 'Mudar para Vidro', 'v32_act_mica': 'Mudar para Mica',
    },
    'zh-HK': {
        'version_v32': '32.0', 'wn32_title': '32.0 有咩新功能', 'wn_desc32': '32.0 帶來 Aero 2.0：四種材質、強調色染色，同更多可見嘅視窗同浮層細節。',
        'wn_v32': 'AERO 2.0', 'wn32_materials': '四種材質', 'wn32_materials_d': '玻璃、亞克力、雲母、純色可喺個人化直接切換，工作列、開始、通知同視窗同步變化。',
        'wn32_studio': 'Aero 工作室', 'wn32_studio_d': '即時預覽材質，調整強調色染色同發光，並查看按鈕、膠囊同視窗樣本。',
        'welcome_body_v32': '安裝已完成。32.0 帶來 Aero 2.0：四種材質同 Aero 工作室。',
        'set_aero_mode': 'Aero 材質', 'set_aero_mode_desc': '選擇視窗同浮層嘅材質表現。',
        'v32_mode_glass': '玻璃', 'v32_mode_acrylic': '亞克力', 'v32_mode_mica': '雲母', 'v32_mode_solid': '純色',
        'v32_desc_glass': '高透玻璃同強模糊', 'v32_desc_acrylic': '柔和半透明同模糊', 'v32_desc_mica': '桌布色調同輕模糊', 'v32_desc_solid': '不透明，無模糊',
        'app_aerostudio': 'Aero 工作室', 'v32_studio_sub': '即時查看同調整 Aero 2.0 材質。', 'v32_materials': '材質預覽',
        'v32_tune': '調整', 'v32_tint': '染色強度', 'v32_glow': '強調色發光', 'v32_samples': '視覺元素樣本',
        'v32_sample_window': '材質視窗', 'v32_sample_window_d': '亞克力材質下嘅視窗卡片', 'v32_sample_pill': '玻璃膠囊', 'v32_sample_button': '主按鈕',
        'v32_act_glass': '切換玻璃材質', 'v32_act_mica': '切換雲母材質',
    },
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    cur = read('en-GB')
    # en-GB uses en-US wording with British spelling
    from add_v32_locales import V32
    cur.update({k: v for k, v in V32['en-US'].items() if k in cur})
    cur.update({
        'set_aero_mode_desc': 'Choose how windows and flyouts look.',
        'v32_tune': 'Tune', 'v32_samples': 'Visual element samples',
    })
    write('en-GB', cur)
    for code in ['fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
        cur = read(code)
        cur.update({k: v for k, v in LOCAL[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
