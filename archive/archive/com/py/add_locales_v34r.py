# -*- coding: utf-8 -*-
"""34.0 Release 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v34r':'34.0','wn34r_title':'Nouveautés de 34.0 Release','wn_desc34r':'34.0 Release : Gestion des disques renforcée, nouveau Centre de contrôle, Moniteur de performances, Hub de version et Stockage dans les Paramètres Fluent.',
  'wn_v34r':'34.0 RELEASE','wn34r_disk':'Gestion des disques renforcée','wn34r_disk_d':'Carte visuelle des partitions, statistiques de capacité, état, et actions formater/réduire/étendre/supprimer/nouveau volume.',
  'wn34r_apps':'Plus d’applications système','wn34r_apps_d':'Centre de contrôle, Moniteur de performances et Hub de version ajoutés au Démarrer et à la palette de commandes.',
  'wn34r_storage':'Paramètres de stockage','wn34r_storage_d':'Une page Stockage dans les Paramètres Fluent affiche l’utilisation et les fichiers, avec accès direct à la Gestion des disques.',
  'welcome_body_v34r':'Installation terminée. 34.0 Release : gestion des disques renforcée, Centre de contrôle, performances et Hub de version.',
  'app_diskmgmt':'Gestion des disques','app_controlcenter':'Centre de contrôle','app_performance':'Moniteur de performances','app_releasehub':'Hub de version','set_storage':'Stockage',
  'v34r_disk_sub':'Gérer les partitions, la capacité et les fichiers.','v34r_refresh':'Actualiser','v34r_capacity':'Capacité','v34r_used':'Utilisé','v34r_free':'Libre','v34r_files':'Fichiers temporaires',
  'v34r_health_full':'Espace insuffisant','v34r_health_busy':'Assez plein','v34r_health_ok':'Normal','v34r_new_volume':'Nouveau volume','v34r_format':'Formater','v34r_shrink':'Réduire','v34r_extend':'Étendre','v34r_delete':'Supprimer',
  'v34r_control_sub':'Régler rapidement le sans-fil, le mode nuit et les effets.','v34r_night':'Mode nuit','v34r_brightness':'Luminosité','v34r_volume':'Volume',
  'v34r_perf_sub':'Voir les ressources système et les fenêtres ouvertes.','v34r_cpu':'Processeur','v34r_memory':'Mémoire','v34r_gpu':'GPU','v34r_disk_usage':'Disque','v34r_processes':'Processus','v34r_none':'Aucun',
  'v34r_release_sub':'Points forts de la version 34.0.','v34r_rel_disk':'Gestion des disques renforcée','v34r_rel_disk_d':'Carte des partitions, statistiques et toutes les actions.','v34r_rel_apps':'Plus d’applications système','v34r_rel_apps_d':'Centre de contrôle, performances et Hub de version disponibles.',
  'v34r_rel_settings':'Paramètres Fluent complétés','v34r_rel_settings_d':'Page Stockage ajoutée ; Bluetooth, Réseau, Applications et Compte sont utilisables.','v34r_rel_icons':'Icônes Fluent 11','v34r_rel_icons_d':'Icônes vectorielles de style Fluent pour les applications courantes.',
  'v34r_open_disk':'Ouvrir la gestion des disques','v34r_open_disk_d':'Ouvrir l’interface complète.','v34r_storage_sense':'Senseur de stockage','v34r_storage_sense_d':'Nettoyer automatiquement les fichiers temporaires inutiles.',
  'v34r_c_disk':'Gestion des disques','v34r_c_apps':'Applications système','v34r_c_storage':'Paramètres de stockage'},
 'de-DE': {
  'version_v34r':'34.0','wn34r_title':'Neuigkeiten in 34.0 Release','wn_desc34r':'34.0 Release: Verbesserte Datenträgerverwaltung, neues Kontrollcenter, Leistungsmonitor, Release-Hub und Speicher in den Fluent-Einstellungen.',
  'wn_v34r':'34.0 RELEASE','wn34r_disk':'Datenträgerverwaltung verbessert','wn34r_disk_d':'Visuelle Partitionstabelle, Kapazitätsstatistik, Zustand und Aktionen formatieren/verkleinern/erweitern/löschen/neues Volume.',
  'wn34r_apps':'Weitere System-Apps','wn34r_apps_d':'Kontrollcenter, Leistungsmonitor und Release-Hub in Start und Befehlspalette ergänzt.',
  'wn34r_storage':'Speichereinstellungen','wn34r_storage_d':'Neue Seite „Speicher“ in den Fluent-Einstellungen mit Belegung und Dateianzahl sowie Direktzugriff auf die Datenträgerverwaltung.',
  'welcome_body_v34r':'Installation abgeschlossen. 34.0 Release: verbesserte Datenträgerverwaltung, Kontrollcenter, Leistungsmonitor und Release-Hub.',
  'app_diskmgmt':'Datenträgerverwaltung','app_controlcenter':'Kontrollcenter','app_performance':'Leistungsmonitor','app_releasehub':'Release-Hub','set_storage':'Speicher',
  'v34r_disk_sub':'Partitionen, Kapazität und Dateien verwalten.','v34r_refresh':'Aktualisieren','v34r_capacity':'Kapazität','v34r_used':'Belegt','v34r_free':'Frei','v34r_files':'Temporäre Dateien',
  'v34r_health_full':'Zu wenig Platz','v34r_health_busy':'Ziemlich voll','v34r_health_ok':'Normal','v34r_new_volume':'Neues Volume','v34r_format':'Formatieren','v34r_shrink':'Verkleinern','v34r_extend':'Erweitern','v34r_delete':'Löschen',
  'v34r_control_sub':'Drahtlos, Nachtmodus und Effekte schnell anpassen.','v34r_night':'Nachtmodus','v34r_brightness':'Helligkeit','v34r_volume':'Lautstärke',
  'v34r_perf_sub':'Systemressourcen und offene Fenster ansehen.','v34r_cpu':'Prozessor','v34r_memory':'Arbeitsspeicher','v34r_gpu':'GPU','v34r_disk_usage':'Datenträger','v34r_processes':'Prozesse','v34r_none':'Keine',
  'v34r_release_sub':'Höhepunkte der Version 34.0.','v34r_rel_disk':'Datenträgerverwaltung verbessert','v34r_rel_disk_d':'Partitionskarte, Statistik und vollständige Aktionen.','v34r_rel_apps':'Weitere System-Apps','v34r_rel_apps_d':'Kontrollcenter, Leistungsmonitor und Release-Hub nutzbar.',
  'v34r_rel_settings':'Fluent-Einstellungen vervollständigt','v34r_rel_settings_d':'Speicherseite hinzugefügt; Bluetooth, Netzwerk, Apps und Konto sind bedienbar.','v34r_rel_icons':'Fluent 11-Icons','v34r_rel_icons_d':'Fluent-artige Vektoricons für häufige Apps.',
  'v34r_open_disk':'Datenträgerverwaltung öffnen','v34r_open_disk_d':'Vollständige Oberfläche öffnen.','v34r_storage_sense':'Speicher-Sensor','v34r_storage_sense_d':'Unnötige temporäre Dateien automatisch bereinigen.',
  'v34r_c_disk':'Datenträgerverwaltung','v34r_c_apps':'System-Apps','v34r_c_storage':'Speichereinstellungen'},
 'es-ES': {
  'version_v34r':'34.0','wn34r_title':'Novedades de 34.0 Release','wn_desc34r':'34.0 Release: Administración de discos mejorada, nuevo Centro de control, Monitor de rendimiento, Centro de versiones y Almacenamiento en Ajustes Fluent.',
  'wn_v34r':'34.0 RELEASE','wn34r_disk':'Administración de discos mejorada','wn34r_disk_d':'Mapa visual de particiones, estadísticas de capacidad, estado y acciones formatear/reducir/ampliar/eliminar/nuevo volumen.',
  'wn34r_apps':'Más aplicaciones del sistema','wn34r_apps_d':'Centro de control, Monitor de rendimiento y Centro de versiones añadidos a Inicio y la paleta de comandos.',
  'wn34r_storage':'Ajustes de almacenamiento','wn34r_storage_d':'Nueva página Almacenamiento en Ajustes Fluent con uso y número de archivos, y acceso directo a Administración de discos.',
  'welcome_body_v34r':'Instalación completada. 34.0 Release: administración de discos mejorada, Centro de control, rendimiento y Centro de versiones.',
  'app_diskmgmt':'Administración de discos','app_controlcenter':'Centro de control','app_performance':'Monitor de rendimiento','app_releasehub':'Centro de versiones','set_storage':'Almacenamiento',
  'v34r_disk_sub':'Administrar particiones, capacidad y archivos.','v34r_refresh':'Actualizar','v34r_capacity':'Capacidad','v34r_used':'Usado','v34r_free':'Libre','v34r_files':'Archivos temporales',
  'v34r_health_full':'Poco espacio','v34r_health_busy':'Bastante lleno','v34r_health_ok':'Correcto','v34r_new_volume':'Nuevo volumen','v34r_format':'Formatear','v34r_shrink':'Reducir','v34r_extend':'Ampliar','v34r_delete':'Eliminar',
  'v34r_control_sub':'Ajustar rápidamente inalámbrico, modo nocturno y efectos.','v34r_night':'Modo nocturno','v34r_brightness':'Brillo','v34r_volume':'Volumen',
  'v34r_perf_sub':'Ver recursos del sistema y ventanas abiertas.','v34r_cpu':'Procesador','v34r_memory':'Memoria','v34r_gpu':'GPU','v34r_disk_usage':'Disco','v34r_processes':'Procesos','v34r_none':'Ninguno',
  'v34r_release_sub':'Novedades principales de 34.0.','v34r_rel_disk':'Administración de discos mejorada','v34r_rel_disk_d':'Mapa de particiones, estadísticas y todas las acciones.','v34r_rel_apps':'Más aplicaciones del sistema','v34r_rel_apps_d':'Centro de control, rendimiento y Centro de versiones disponibles.',
  'v34r_rel_settings':'Ajustes Fluent completados','v34r_rel_settings_d':'Página de Almacenamiento añadida; Bluetooth, Red, Aplicaciones y Cuenta son utilizables.','v34r_rel_icons':'Iconos Fluent 11','v34r_rel_icons_d':'Iconos vectoriales estilo Fluent para apps comunes.',
  'v34r_open_disk':'Abrir Administración de discos','v34r_open_disk_d':'Abrir la interfaz completa.','v34r_storage_sense':'Sensor de almacenamiento','v34r_storage_sense_d':'Limpiar automáticamente archivos temporales innecesarios.',
  'v34r_c_disk':'Administración de discos','v34r_c_apps':'Aplicaciones del sistema','v34r_c_storage':'Ajustes de almacenamiento'},
 'pt-BR': {
  'version_v34r':'34.0','wn34r_title':'Novidades do 34.0 Release','wn_desc34r':'34.0 Release: Gerenciamento de Disco reforçado, novo Centro de Controle, Monitor de Desempenho, Hub de Versão e Armazenamento nas Configurações Fluent.',
  'wn_v34r':'34.0 RELEASE','wn34r_disk':'Gerenciamento de disco reforçado','wn34r_disk_d':'Mapa visual de partições, estatísticas de capacidade, integridade e ações formatar/reduzir/estender/excluir/novo volume.',
  'wn34r_apps':'Mais apps do sistema','wn34r_apps_d':'Centro de Controle, Monitor de Desempenho e Hub de Versão adicionados ao Início e à paleta de comandos.',
  'wn34r_storage':'Configurações de armazenamento','wn34r_storage_d':'Nova página Armazenamento nas Configurações Fluent mostra uso e quantidade de arquivos, com acesso direto ao Gerenciamento de Disco.',
  'welcome_body_v34r':'Instalação concluída. 34.0 Release: Gerenciamento de Disco reforçado, Centro de Controle, desempenho e Hub de Versão.',
  'app_diskmgmt':'Gerenciamento de Disco','app_controlcenter':'Centro de Controle','app_performance':'Monitor de Desempenho','app_releasehub':'Hub de Versão','set_storage':'Armazenamento',
  'v34r_disk_sub':'Gerenciar partições, capacidade e arquivos.','v34r_refresh':'Atualizar','v34r_capacity':'Capacidade','v34r_used':'Usado','v34r_free':'Livre','v34r_files':'Arquivos temporários',
  'v34r_health_full':'Pouco espaço','v34r_health_busy':'Bastante cheio','v34r_health_ok':'Normal','v34r_new_volume':'Novo volume','v34r_format':'Formatar','v34r_shrink':'Reduzir','v34r_extend':'Estender','v34r_delete':'Excluir',
  'v34r_control_sub':'Ajustar rapidamente sem fio, modo noturno e efeitos.','v34r_night':'Modo noturno','v34r_brightness':'Brilho','v34r_volume':'Volume',
  'v34r_perf_sub':'Ver recursos do sistema e janelas abertas.','v34r_cpu':'Processador','v34r_memory':'Memória','v34r_gpu':'GPU','v34r_disk_usage':'Disco','v34r_processes':'Processos','v34r_none':'Nenhum',
  'v34r_release_sub':'Destaques da versão 34.0.','v34r_rel_disk':'Gerenciamento de disco reforçado','v34r_rel_disk_d':'Mapa de partições, estatísticas e todas as ações.','v34r_rel_apps':'Mais apps do sistema','v34r_rel_apps_d':'Centro de Controle, desempenho e Hub de Versão disponíveis.',
  'v34r_rel_settings':'Configurações Fluent concluídas','v34r_rel_settings_d':'Página de Armazenamento adicionada; Bluetooth, Rede, Aplicativos e Conta funcionais.','v34r_rel_icons':'Ícones Fluent 11','v34r_rel_icons_d':'Ícones vetoriais estilo Fluent para apps comuns.',
  'v34r_open_disk':'Abrir Gerenciamento de Disco','v34r_open_disk_d':'Abrir a interface completa.','v34r_storage_sense':'Sensor de armazenamento','v34r_storage_sense_d':'Limpar automaticamente arquivos temporários desnecessários.',
  'v34r_c_disk':'Gerenciamento de disco','v34r_c_apps':'Apps do sistema','v34r_c_storage':'Configurações de armazenamento'},
 'zh-HK': {
  'version_v34r':'34.0','wn34r_title':'34.0 正式版有咩新功能','wn_desc34r':'34.0 正式版：磁碟管理大幅加強，新增控制中心、效能監視器、版本中心，並把儲存整合進 Fluent 設定。',
  'wn_v34r':'34.0 RELEASE','wn34r_disk':'磁碟管理加強','wn34r_disk_d':'視覺化分割區圖、容量統計、健康狀態，以及格式化、壓縮、擴充、刪除與新增磁碟區操作。',
  'wn34r_apps':'更多系統應用程式','wn34r_apps_d':'新增控制中心、效能監視器與版本中心；命令選擇區與開始功能表同步加入入口。',
  'wn34r_storage':'儲存設定','wn34r_storage_d':'Fluent 設定新增「儲存」頁，顯示磁碟佔用、檔案數量，並可一鍵開啟磁碟管理。',
  'welcome_body_v34r':'安裝已完成。34.0 正式版：加強的磁碟管理、控制中心、效能監視器與版本中心。',
  'app_diskmgmt':'磁碟管理','app_controlcenter':'控制中心','app_performance':'效能監視器','app_releasehub':'版本中心','set_storage':'儲存',
  'v34r_disk_sub':'管理磁碟分割區、容量與檔案。','v34r_refresh':'重新整理','v34r_capacity':'總容量','v34r_used':'已用','v34r_free':'可用','v34r_files':'暫存檔',
  'v34r_health_full':'空間不足','v34r_health_busy':'較滿','v34r_health_ok':'正常','v34r_new_volume':'新增磁碟區','v34r_format':'格式化','v34r_shrink':'壓縮','v34r_extend':'擴充','v34r_delete':'刪除',
  'v34r_control_sub':'快速調整無線、夜間模式與系統效果。','v34r_night':'夜間模式','v34r_brightness':'亮度','v34r_volume':'音量',
  'v34r_perf_sub':'查看系統資源與目前視窗處理程序。','v34r_cpu':'處理器','v34r_memory':'記憶體','v34r_gpu':'顯示卡','v34r_disk_usage':'磁碟','v34r_processes':'處理程序','v34r_none':'暫無',
  'v34r_release_sub':'34.0 正式版主要更新。','v34r_rel_disk':'磁碟管理加強','v34r_rel_disk_d':'視覺化分割區圖、容量統計與完整分割區操作。','v34r_rel_apps':'更多系統應用程式','v34r_rel_apps_d':'控制中心、效能監視器、版本中心全部可用。',
  'v34r_rel_settings':'Fluent 設定補全','v34r_rel_settings_d':'新增儲存頁，藍牙、網路、應用程式、帳戶頁均可操作。','v34r_rel_icons':'Fluent 11 圖示','v34r_rel_icons_d':'常用應用程式換成 Fluent 風格向量圖示。',
  'v34r_open_disk':'開啟磁碟管理','v34r_open_disk_d':'進入完整磁碟管理介面。','v34r_storage_sense':'儲存感知','v34r_storage_sense_d':'自動清理不需要的暫存檔。',
  'v34r_c_disk':'磁碟管理','v34r_c_apps':'系統應用程式','v34r_c_storage':'儲存設定'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v34r_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
