# Jalankan setelah `npx cap add android`: python3 tools/add-widget.py
import pathlib as p
m=p.Path('android/app/src/main')
def w(f,t):
    x=m/f;x.parent.mkdir(parents=True,exist_ok=True);x.write_text(t)
w('java/com/kiranacantik/wallclock/ClockWidget.java','package com.kiranacantik.wallclock;\npublic class ClockWidget extends android.appwidget.AppWidgetProvider {}\n')
A='xmlns:android="http://schemas.android.com/apk/res/android"'
T='<TextClock android:layout_width="wrap_content" android:layout_height="wrap_content" android:textColor="#FFFFFF" '
w('res/layout/clock_widget.xml',f'<LinearLayout {A} android:layout_width="match_parent" android:layout_height="match_parent" android:orientation="vertical" android:gravity="center" android:background="#E0247A">{T}android:format12Hour="hh:mm a" android:format24Hour="HH:mm" android:textSize="36sp"/>{T}android:format12Hour="EEE, d MMM yyyy" android:format24Hour="EEE, d MMM yyyy" android:textSize="14sp"/></LinearLayout>')
w('res/xml/clock_widget_info.xml',f'<appwidget-provider {A} android:minWidth="180dp" android:minHeight="80dp" android:initialLayout="@layout/clock_widget" android:updatePeriodMillis="0" android:resizeMode="horizontal|vertical" android:widgetCategory="home_screen"/>')
mf=m/'AndroidManifest.xml';s=mf.read_text()
if 'ClockWidget' not in s:
    s=s.replace('</application>','<receiver android:name=".ClockWidget" android:exported="false"><intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE"/></intent-filter><meta-data android:name="android.appwidget.provider" android:resource="@xml/clock_widget_info"/></receiver></application>')
    s=s.replace('</manifest>','<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM"/><uses-permission android:name="android.permission.VIBRATE"/><uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION"/></manifest>')
    mf.write_text(s)
print('Widget terpasang')
