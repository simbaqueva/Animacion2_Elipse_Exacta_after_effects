// ╔══════════════════════════════════════════════════════════════╗
// ║  ANIMACION2 — ExtendScript para Adobe After Effects          ║
// ║  Generado automaticamente con datos pixel-exactos de:        ║
// ║  animacion2.mp4  (1920x1080, 30fps, 292 frames = 9.73s)     ║
// ╚══════════════════════════════════════════════════════════════╝
//
// ANÁLISIS COMPLETO:
//   • Fondo: Negro #000000
//   • Rectangulo teal fijo: x=0 y=455 w=620 h=625 color=#51490E (teal oscuro)
//   • Elipse roja: color #FF0030, tamaño base 170x170px
//     - Se deforma en rebotes (aspect ratio 0.17 a 1.96)
//     - Trayectoria: inicio top-left → diagonal → loops → salida der → re-entrada izq → reposo
//   • Total keyframes de posicion: 282
//   • Keyframes de escala(deformacion): 282

(function animacion2() {

    // ─── 1. Composicion ──────────────────────────────────────────
    var duracion = 9.733333;   // segundos
    var fps      = 30.0;
    var comp = app.project.items.addComp(
        "Animacion2_Elipse_Exacta",
        1920, 1080,           // 1920 x 1080
        1.0,                  // pixel aspect ratio
        duracion,
        fps
    );
    comp.bgColor = [0.0, 0.0, 0.0];   //  #000000 negro

    app.beginUndoGroup("Animacion2_Elipse_Exacta");

    // ─── 2. Capa Solida: Rectangulo Teal ─────────────────────────
    //  Detectado en video: x=0, y=455, w=620, h=625
    //  Color BGR(18,74,81) = RGB(81,74,18) = #514A12
    //  Normalizado: R=81/255=0.3176  G=74/255=0.2902  B=18/255=0.0706
    var tealSolid = comp.layers.addSolid(
        [0.317647, 0.290196, 0.070588],   // color teal oscuro #514A12 exacto del video
        "Rectangulo_Teal",
        620,     // ancho = 620 px
        625,     // alto  = 625 px
        1.0
    );
    // Posicion: AE usa el CENTRO de la capa
    tealSolid.property("Position").setValue([310, 767]);
    tealSolid.property("Opacity").setValue(100);
    tealSolid.outPoint = duracion;
    // El orden de capas se ajusta al final con moveToEnd()

    // ─── 3. Capa Shape: Elipse Roja ──────────────────────────────
    var ellLayer = comp.layers.addShape();
    ellLayer.name = "Elipse_Roja";

    var contents  = ellLayer.property("Contents");
    var grp       = contents.addProperty("ADBE Vector Group");
    grp.name      = "GrupoElipse";

    // Shape Ellipse
    var ellShape  = grp.property("Contents").addProperty("ADBE Vector Shape - Ellipse");
    ellShape.property("ADBE Vector Ellipse Size").setValue([170, 170]);
    ellShape.property("ADBE Vector Ellipse Position").setValue([0, 0]);

    // Relleno rojo #FF0030
    var fill = grp.property("Contents").addProperty("ADBE Vector Graphic - Fill");
    fill.property("Color").setValue([1.0, 0.0, 0.188]);  // #FF0030

    // Anchor Point en (0,0) → el pivot es el CENTRO del shape
    ellLayer.property("Anchor Point").setValue([0, 0]);
    ellLayer.outPoint = duracion;

    // ─── 4. Keyframes de POSICION ────────────────────────────────
    //  cx,cy en pixeles desde top-left del comp (como en el video original)
    var pos = ellLayer.property("Position");
    pos.setValue([109, 375]);  // valor inicial (frame 0)

    pos.setValueAtTime(0.0000, [109, 375]);
    pos.setValueAtTime(0.0333, [109, 375]);
    pos.setValueAtTime(0.0667, [126, 374]);
    pos.setValueAtTime(0.1000, [145, 374]);
    pos.setValueAtTime(0.1333, [167, 374]);
    pos.setValueAtTime(0.1667, [190, 374]);
    pos.setValueAtTime(0.2000, [189, 374]);
    pos.setValueAtTime(0.2333, [214, 374]);
    pos.setValueAtTime(0.2667, [239, 374]);
    pos.setValueAtTime(0.3000, [266, 374]);
    pos.setValueAtTime(0.3333, [294, 373]);
    pos.setValueAtTime(0.3667, [323, 373]);
    pos.setValueAtTime(0.4000, [323, 373]);
    pos.setValueAtTime(0.4333, [353, 373]);
    pos.setValueAtTime(0.4667, [383, 373]);
    pos.setValueAtTime(0.5000, [415, 373]);
    pos.setValueAtTime(0.5333, [447, 373]);
    pos.setValueAtTime(0.5667, [447, 373]);
    pos.setValueAtTime(0.6000, [479, 373]);
    pos.setValueAtTime(0.6333, [510, 373]);
    pos.setValueAtTime(0.6667, [542, 373]);
    pos.setValueAtTime(0.7000, [573, 373]);
    pos.setValueAtTime(0.7333, [573, 373]);
    pos.setValueAtTime(0.7667, [605, 374]);
    pos.setValueAtTime(0.8000, [632, 376]);
    pos.setValueAtTime(0.8333, [695, 423]);
    pos.setValueAtTime(0.8667, [713, 464]);
    pos.setValueAtTime(0.9000, [713, 464]);
    pos.setValueAtTime(0.9333, [727, 505]);
    pos.setValueAtTime(0.9667, [737, 548]);
    pos.setValueAtTime(1.0000, [744, 591]);
    pos.setValueAtTime(1.0333, [752, 634]);
    pos.setValueAtTime(1.0667, [752, 634]);
    pos.setValueAtTime(1.1000, [757, 678]);
    pos.setValueAtTime(1.1333, [762, 721]);
    pos.setValueAtTime(1.1667, [766, 764]);
    pos.setValueAtTime(1.2000, [769, 808]);
    pos.setValueAtTime(1.2333, [769, 808]);
    pos.setValueAtTime(1.2667, [772, 852]);
    pos.setValueAtTime(1.3000, [775, 902]);
    pos.setValueAtTime(1.3333, [781, 974]);
    pos.setValueAtTime(1.3667, [786, 1023]);
    pos.setValueAtTime(1.4000, [793, 981]);
    pos.setValueAtTime(1.4333, [793, 981]);
    pos.setValueAtTime(1.4667, [799, 936]);
    pos.setValueAtTime(1.5000, [807, 893]);
    pos.setValueAtTime(1.5333, [820, 848]);
    pos.setValueAtTime(1.5667, [836, 804]);
    pos.setValueAtTime(1.6000, [836, 804]);
    pos.setValueAtTime(1.6333, [845, 761]);
    pos.setValueAtTime(1.6667, [854, 717]);
    pos.setValueAtTime(1.7000, [867, 687]);
    pos.setValueAtTime(1.7333, [869, 657]);
    pos.setValueAtTime(1.7667, [869, 657]);
    pos.setValueAtTime(1.8000, [870, 625]);
    pos.setValueAtTime(1.8333, [872, 595]);
    pos.setValueAtTime(1.8667, [876, 559]);
    pos.setValueAtTime(1.9000, [882, 521]);
    pos.setValueAtTime(1.9333, [893, 485]);
    pos.setValueAtTime(1.9667, [911, 487]);
    pos.setValueAtTime(2.0000, [911, 487]);
    pos.setValueAtTime(2.0333, [921, 520]);
    pos.setValueAtTime(2.0667, [931, 553]);
    pos.setValueAtTime(2.1000, [939, 587]);
    pos.setValueAtTime(2.1333, [947, 620]);
    pos.setValueAtTime(2.1667, [947, 620]);
    pos.setValueAtTime(2.2000, [952, 654]);
    pos.setValueAtTime(2.2333, [958, 688]);
    pos.setValueAtTime(2.2667, [962, 723]);
    pos.setValueAtTime(2.3000, [968, 764]);
    pos.setValueAtTime(2.3333, [976, 826]);
    pos.setValueAtTime(2.3667, [976, 826]);
    pos.setValueAtTime(2.4000, [982, 883]);
    pos.setValueAtTime(2.4333, [987, 912]);
    pos.setValueAtTime(2.4667, [992, 941]);
    pos.setValueAtTime(2.5000, [996, 971]);
    pos.setValueAtTime(2.5333, [1007, 996]);
    pos.setValueAtTime(2.5667, [1023, 962]);
    pos.setValueAtTime(2.6000, [1023, 962]);
    pos.setValueAtTime(2.6333, [1031, 925]);
    pos.setValueAtTime(2.6667, [1040, 887]);
    pos.setValueAtTime(2.7000, [1053, 863]);
    pos.setValueAtTime(2.7333, [1053, 838]);
    pos.setValueAtTime(2.7667, [1053, 838]);
    pos.setValueAtTime(2.8000, [1055, 813]);
    pos.setValueAtTime(2.8333, [1055, 789]);
    pos.setValueAtTime(2.8667, [1057, 758]);
    pos.setValueAtTime(2.9000, [1063, 726]);
    pos.setValueAtTime(2.9333, [1066, 694]);
    pos.setValueAtTime(2.9667, [1066, 694]);
    pos.setValueAtTime(3.0000, [1068, 664]);
    pos.setValueAtTime(3.0333, [1075, 634]);
    pos.setValueAtTime(3.0667, [1091, 604]);
    pos.setValueAtTime(3.1000, [1117, 599]);
    pos.setValueAtTime(3.1333, [1133, 624]);
    pos.setValueAtTime(3.1667, [1133, 624]);
    pos.setValueAtTime(3.2000, [1144, 650]);
    pos.setValueAtTime(3.2333, [1153, 677]);
    pos.setValueAtTime(3.2667, [1160, 705]);
    pos.setValueAtTime(3.3000, [1168, 733]);
    pos.setValueAtTime(3.3333, [1168, 733]);
    pos.setValueAtTime(3.3667, [1180, 794]);
    pos.setValueAtTime(3.4000, [1190, 850]);
    pos.setValueAtTime(3.4333, [1198, 903]);
    pos.setValueAtTime(3.4667, [1204, 925]);
    pos.setValueAtTime(3.5000, [1204, 925]);
    pos.setValueAtTime(3.5333, [1204, 925]);
    pos.setValueAtTime(3.5667, [1209, 949]);
    pos.setValueAtTime(3.6000, [1216, 971]);
    pos.setValueAtTime(3.6333, [1228, 993]);
    pos.setValueAtTime(3.6667, [1228, 993]);
    pos.setValueAtTime(3.7000, [1253, 939]);
    pos.setValueAtTime(3.7333, [1263, 910]);
    pos.setValueAtTime(3.7667, [1274, 893]);
    pos.setValueAtTime(3.8000, [1277, 877]);
    pos.setValueAtTime(3.8333, [1277, 877]);
    pos.setValueAtTime(3.8667, [1277, 877]);
    pos.setValueAtTime(3.9000, [1277, 877]);
    pos.setValueAtTime(3.9333, [1277, 877]);
    pos.setValueAtTime(3.9667, [1278, 860]);
    pos.setValueAtTime(4.0000, [1291, 777]);
    pos.setValueAtTime(4.0333, [1291, 777]);
    pos.setValueAtTime(4.0667, [1300, 735]);
    pos.setValueAtTime(4.1000, [1321, 729]);
    pos.setValueAtTime(4.1333, [1321, 729]);
    pos.setValueAtTime(4.1667, [1336, 745]);
    pos.setValueAtTime(4.2000, [1347, 763]);
    pos.setValueAtTime(4.2333, [1355, 784]);
    pos.setValueAtTime(4.2667, [1363, 804]);
    pos.setValueAtTime(4.3000, [1363, 804]);
    pos.setValueAtTime(4.3333, [1363, 804]);
    pos.setValueAtTime(4.3667, [1376, 846]);
    pos.setValueAtTime(4.4000, [1382, 866]);
    pos.setValueAtTime(4.4333, [1387, 887]);
    pos.setValueAtTime(4.4667, [1387, 887]);
    pos.setValueAtTime(4.5000, [1393, 909]);
    pos.setValueAtTime(4.5333, [1398, 930]);
    pos.setValueAtTime(4.5667, [1402, 952]);
    pos.setValueAtTime(4.6000, [1411, 996]);
    pos.setValueAtTime(4.6333, [1411, 996]);
    pos.setValueAtTime(4.6667, [1416, 1011]);
    pos.setValueAtTime(4.7000, [1420, 990]);
    pos.setValueAtTime(4.7333, [1424, 964]);
    pos.setValueAtTime(4.7667, [1429, 939]);
    pos.setValueAtTime(4.8000, [1429, 939]);
    pos.setValueAtTime(4.8333, [1439, 915]);
    pos.setValueAtTime(4.8667, [1452, 890]);
    pos.setValueAtTime(4.9000, [1462, 866]);
    pos.setValueAtTime(4.9333, [1471, 842]);
    pos.setValueAtTime(4.9667, [1471, 842]);
    pos.setValueAtTime(5.0000, [1483, 827]);
    pos.setValueAtTime(5.0333, [1489, 817]);
    pos.setValueAtTime(5.0667, [1492, 808]);
    pos.setValueAtTime(5.1000, [1499, 801]);
    pos.setValueAtTime(5.1333, [1499, 801]);
    pos.setValueAtTime(5.1667, [1512, 802]);
    pos.setValueAtTime(5.2000, [1530, 830]);
    pos.setValueAtTime(5.2333, [1530, 830]);
    pos.setValueAtTime(5.2667, [1533, 848]);
    pos.setValueAtTime(5.3000, [1533, 867]);
    pos.setValueAtTime(5.3333, [1533, 867]);
    pos.setValueAtTime(5.3667, [1546, 903]);
    pos.setValueAtTime(5.4000, [1553, 921]);
    pos.setValueAtTime(5.4333, [1559, 939]);
    pos.setValueAtTime(5.4667, [1563, 958]);
    pos.setValueAtTime(5.5000, [1563, 958]);
    pos.setValueAtTime(5.5333, [1563, 958]);
    pos.setValueAtTime(5.5667, [1570, 962]);
    pos.setValueAtTime(5.6000, [1577, 974]);
    pos.setValueAtTime(5.6333, [1583, 987]);
    pos.setValueAtTime(5.6667, [1583, 987]);
    pos.setValueAtTime(5.7000, [1588, 972]);
    pos.setValueAtTime(5.7333, [1594, 952]);
    pos.setValueAtTime(5.7667, [1600, 932]);
    pos.setValueAtTime(5.8000, [1610, 912]);
    pos.setValueAtTime(5.8333, [1624, 894]);
    pos.setValueAtTime(5.8667, [1624, 894]);
    pos.setValueAtTime(5.9000, [1635, 875]);
    pos.setValueAtTime(5.9333, [1644, 857]);
    pos.setValueAtTime(5.9667, [1656, 847]);
    pos.setValueAtTime(6.0000, [1664, 845]);
    pos.setValueAtTime(6.0333, [1671, 850]);
    pos.setValueAtTime(6.0667, [1671, 850]);
    pos.setValueAtTime(6.1000, [1677, 865]);
    pos.setValueAtTime(6.1333, [1681, 883]);
    pos.setValueAtTime(6.1667, [1684, 900]);
    pos.setValueAtTime(6.2000, [1686, 918]);
    pos.setValueAtTime(6.2333, [1686, 936]);
    pos.setValueAtTime(6.2667, [1686, 936]);
    pos.setValueAtTime(6.3000, [1684, 954]);
    pos.setValueAtTime(6.3333, [1689, 972]);
    pos.setValueAtTime(6.3667, [1693, 991]);
    pos.setValueAtTime(6.4000, [1697, 1009]);
    pos.setValueAtTime(6.4333, [1697, 1009]);
    pos.setValueAtTime(6.4667, [1701, 1022]);
    pos.setValueAtTime(6.5000, [1706, 1015]);
    pos.setValueAtTime(6.5333, [1709, 1000]);
    pos.setValueAtTime(6.5667, [1713, 985]);
    pos.setValueAtTime(6.6000, [1718, 970]);
    pos.setValueAtTime(6.6333, [1723, 955]);
    pos.setValueAtTime(6.6667, [1723, 955]);
    pos.setValueAtTime(6.7000, [1730, 941]);
    pos.setValueAtTime(6.7333, [1736, 928]);
    pos.setValueAtTime(6.7667, [1745, 915]);
    pos.setValueAtTime(6.8000, [1755, 906]);
    pos.setValueAtTime(6.8333, [1755, 906]);
    pos.setValueAtTime(6.8667, [1769, 907]);
    pos.setValueAtTime(6.9000, [1780, 915]);
    pos.setValueAtTime(6.9333, [1789, 927]);
    pos.setValueAtTime(6.9667, [1796, 939]);
    pos.setValueAtTime(7.0000, [1802, 952]);
    pos.setValueAtTime(7.0333, [1808, 965]);
    pos.setValueAtTime(7.0667, [1808, 965]);
    pos.setValueAtTime(7.1000, [1813, 979]);
    pos.setValueAtTime(7.1333, [1817, 994]);
    pos.setValueAtTime(7.1667, [1822, 997]);
    pos.setValueAtTime(7.2000, [1827, 995]);
    pos.setValueAtTime(7.2333, [1827, 995]);
    pos.setValueAtTime(7.2667, [1832, 989]);
    pos.setValueAtTime(7.3000, [1837, 985]);
    pos.setValueAtTime(7.3333, [1840, 980]);
    pos.setValueAtTime(7.3667, [1843, 975]);
    pos.setValueAtTime(7.4000, [1843, 975]);
    pos.setValueAtTime(7.4333, [1846, 971]);
    pos.setValueAtTime(7.4667, [1849, 969]);
    pos.setValueAtTime(7.5000, [1853, 967]);
    pos.setValueAtTime(7.5333, [1857, 969]);
    pos.setValueAtTime(7.5667, [1857, 969]);
    pos.setValueAtTime(7.6000, [1859, 973]);
    pos.setValueAtTime(7.6333, [1865, 981]);
    pos.setValueAtTime(7.6667, [1865, 981]);
    pos.setValueAtTime(7.7000, [1868, 986]);
    pos.setValueAtTime(7.7333, [1868, 986]);
    pos.setValueAtTime(7.7667, [1873, 996]);
    pos.setValueAtTime(7.8000, [1873, 996]);
    pos.setValueAtTime(7.8333, [1875, 998]);
    pos.setValueAtTime(7.8667, [1881, 999]);
    pos.setValueAtTime(7.9000, [1887, 1000]);
    pos.setValueAtTime(7.9333, [1893, 1002]);
    pos.setValueAtTime(7.9667, [1893, 1002]);
    pos.setValueAtTime(8.0000, [1900, 1003]);
    pos.setValueAtTime(8.0333, [1906, 1002]);
    pos.setValueAtTime(8.0667, [1912, 1003]);
    pos.setValueAtTime(8.4333, [303, 375]);
    pos.setValueAtTime(8.4667, [303, 375]);
    pos.setValueAtTime(8.5000, [297, 375]);
    pos.setValueAtTime(8.5333, [289, 375]);
    pos.setValueAtTime(8.5667, [281, 375]);
    pos.setValueAtTime(8.6000, [274, 375]);
    pos.setValueAtTime(8.6333, [274, 375]);
    pos.setValueAtTime(8.6667, [267, 375]);
    pos.setValueAtTime(8.7000, [259, 375]);
    pos.setValueAtTime(8.7333, [252, 375]);
    pos.setValueAtTime(8.7667, [244, 375]);
    pos.setValueAtTime(8.8000, [244, 375]);
    pos.setValueAtTime(8.8333, [237, 375]);
    pos.setValueAtTime(8.8667, [230, 375]);
    pos.setValueAtTime(8.9000, [230, 375]);
    pos.setValueAtTime(8.9333, [230, 375]);
    pos.setValueAtTime(8.9667, [230, 375]);
    pos.setValueAtTime(9.0000, [230, 375]);
    pos.setValueAtTime(9.0333, [230, 375]);
    pos.setValueAtTime(9.0667, [230, 375]);
    pos.setValueAtTime(9.1000, [83, 375]);
    pos.setValueAtTime(9.1333, [83, 375]);
    pos.setValueAtTime(9.1667, [83, 375]);
    pos.setValueAtTime(9.2000, [83, 375]);
    pos.setValueAtTime(9.2333, [83, 375]);
    pos.setValueAtTime(9.2667, [83, 375]);
    pos.setValueAtTime(9.3000, [83, 375]);
    pos.setValueAtTime(9.3333, [83, 375]);
    pos.setValueAtTime(9.3667, [83, 375]);
    pos.setValueAtTime(9.4000, [83, 375]);
    pos.setValueAtTime(9.4333, [83, 375]);
    pos.setValueAtTime(9.4667, [83, 375]);
    pos.setValueAtTime(9.5000, [83, 375]);
    pos.setValueAtTime(9.5333, [83, 375]);
    pos.setValueAtTime(9.5667, [83, 375]);
    pos.setValueAtTime(9.6000, [83, 375]);
    pos.setValueAtTime(9.6333, [83, 375]);
    pos.setValueAtTime(9.6667, [83, 375]);
    pos.setValueAtTime(9.7000, [83, 375]);

    // ─── 5. Keyframes de ESCALA (deformacion al rebotar) ─────────
    //  sx = (w_frame / 170) * 100
    //  sy = (h_frame / 170) * 100
    var sca = ellLayer.property("Scale");
    sca.setValue([100, 100]);

    sca.setValueAtTime(0.0000, [100.0, 97.65]);
    sca.setValueAtTime(0.0333, [100.0, 97.65]);
    sca.setValueAtTime(0.0667, [100.0, 98.24]);
    sca.setValueAtTime(0.1000, [100.0, 98.82]);
    sca.setValueAtTime(0.1333, [100.0, 98.82]);
    sca.setValueAtTime(0.1667, [98.82, 98.82]);
    sca.setValueAtTime(0.2000, [99.41, 98.82]);
    sca.setValueAtTime(0.2333, [98.82, 98.82]);
    sca.setValueAtTime(0.2667, [100.0, 98.82]);
    sca.setValueAtTime(0.3000, [98.82, 98.82]);
    sca.setValueAtTime(0.3333, [98.82, 99.41]);
    sca.setValueAtTime(0.3667, [100.0, 99.41]);
    sca.setValueAtTime(0.4000, [100.0, 99.41]);
    sca.setValueAtTime(0.4333, [100.0, 100.0]);
    sca.setValueAtTime(0.4667, [99.41, 100.0]);
    sca.setValueAtTime(0.5000, [100.0, 100.0]);
    sca.setValueAtTime(0.5333, [100.0, 100.0]);
    sca.setValueAtTime(0.5667, [100.0, 100.0]);
    sca.setValueAtTime(0.6000, [100.0, 100.0]);
    sca.setValueAtTime(0.6333, [99.41, 100.0]);
    sca.setValueAtTime(0.6667, [98.82, 100.0]);
    sca.setValueAtTime(0.7000, [99.41, 99.41]);
    sca.setValueAtTime(0.7333, [99.41, 99.41]);
    sca.setValueAtTime(0.7667, [100.0, 98.82]);
    sca.setValueAtTime(0.8000, [99.41, 99.41]);
    sca.setValueAtTime(0.8333, [95.29, 104.12]);
    sca.setValueAtTime(0.8667, [92.94, 107.06]);
    sca.setValueAtTime(0.9000, [92.94, 107.06]);
    sca.setValueAtTime(0.9333, [90.59, 110.0]);
    sca.setValueAtTime(0.9667, [88.24, 112.35]);
    sca.setValueAtTime(1.0000, [84.12, 114.12]);
    sca.setValueAtTime(1.0333, [82.35, 117.06]);
    sca.setValueAtTime(1.0667, [82.35, 117.06]);
    sca.setValueAtTime(1.1000, [78.82, 120.0]);
    sca.setValueAtTime(1.1333, [77.65, 122.94]);
    sca.setValueAtTime(1.1667, [75.29, 125.29]);
    sca.setValueAtTime(1.2000, [73.53, 127.65]);
    sca.setValueAtTime(1.2333, [73.53, 127.65]);
    sca.setValueAtTime(1.2667, [70.0, 129.41]);
    sca.setValueAtTime(1.3000, [75.88, 124.12]);
    sca.setValueAtTime(1.3333, [107.06, 93.53]);
    sca.setValueAtTime(1.3667, [131.18, 67.06]);
    sca.setValueAtTime(1.4000, [121.76, 77.65]);
    sca.setValueAtTime(1.4333, [121.76, 77.65]);
    sca.setValueAtTime(1.4667, [113.53, 86.47]);
    sca.setValueAtTime(1.5000, [104.71, 95.29]);
    sca.setValueAtTime(1.5333, [95.88, 105.29]);
    sca.setValueAtTime(1.5667, [87.06, 113.53]);
    sca.setValueAtTime(1.6000, [87.06, 113.53]);
    sca.setValueAtTime(1.6333, [78.82, 121.18]);
    sca.setValueAtTime(1.6667, [70.59, 130.0]);
    sca.setValueAtTime(1.7000, [78.82, 123.53]);
    sca.setValueAtTime(1.7333, [84.12, 116.47]);
    sca.setValueAtTime(1.7667, [84.12, 116.47]);
    sca.setValueAtTime(1.8000, [89.41, 109.41]);
    sca.setValueAtTime(1.8333, [96.47, 102.35]);
    sca.setValueAtTime(1.8667, [97.06, 102.35]);
    sca.setValueAtTime(1.9000, [94.71, 104.71]);
    sca.setValueAtTime(1.9333, [90.59, 107.06]);
    sca.setValueAtTime(1.9667, [88.82, 110.0]);
    sca.setValueAtTime(2.0000, [88.82, 110.0]);
    sca.setValueAtTime(2.0333, [86.47, 112.94]);
    sca.setValueAtTime(2.0667, [84.12, 116.47]);
    sca.setValueAtTime(2.1000, [81.18, 118.82]);
    sca.setValueAtTime(2.1333, [78.82, 121.76]);
    sca.setValueAtTime(2.1667, [78.82, 121.76]);
    sca.setValueAtTime(2.2000, [75.29, 124.71]);
    sca.setValueAtTime(2.2333, [72.94, 127.06]);
    sca.setValueAtTime(2.2667, [70.59, 130.59]);
    sca.setValueAtTime(2.3000, [75.29, 124.71]);
    sca.setValueAtTime(2.3333, [105.88, 93.53]);
    sca.setValueAtTime(2.3667, [105.88, 93.53]);
    sca.setValueAtTime(2.4000, [130.0, 69.41]);
    sca.setValueAtTime(2.4333, [121.76, 77.65]);
    sca.setValueAtTime(2.4667, [112.94, 86.47]);
    sca.setValueAtTime(2.5000, [103.53, 95.29]);
    sca.setValueAtTime(2.5333, [95.29, 98.82]);
    sca.setValueAtTime(2.5667, [85.88, 113.53]);
    sca.setValueAtTime(2.6000, [85.88, 113.53]);
    sca.setValueAtTime(2.6333, [78.24, 121.18]);
    sca.setValueAtTime(2.6667, [70.59, 130.59]);
    sca.setValueAtTime(2.7000, [78.82, 123.53]);
    sca.setValueAtTime(2.7333, [84.12, 117.06]);
    sca.setValueAtTime(2.7667, [84.12, 117.06]);
    sca.setValueAtTime(2.8000, [90.59, 109.41]);
    sca.setValueAtTime(2.8333, [97.06, 102.35]);
    sca.setValueAtTime(2.8667, [98.24, 101.76]);
    sca.setValueAtTime(2.9000, [95.29, 103.53]);
    sca.setValueAtTime(2.9333, [92.94, 106.47]);
    sca.setValueAtTime(2.9667, [92.94, 106.47]);
    sca.setValueAtTime(3.0000, [90.59, 108.24]);
    sca.setValueAtTime(3.0333, [88.24, 110.59]);
    sca.setValueAtTime(3.0667, [85.88, 113.53]);
    sca.setValueAtTime(3.1000, [84.12, 115.88]);
    sca.setValueAtTime(3.1333, [81.18, 117.65]);
    sca.setValueAtTime(3.1667, [81.18, 117.65]);
    sca.setValueAtTime(3.2000, [80.0, 120.59]);
    sca.setValueAtTime(3.2333, [76.47, 122.94]);
    sca.setValueAtTime(3.2667, [75.29, 125.29]);
    sca.setValueAtTime(3.3000, [72.94, 127.65]);
    sca.setValueAtTime(3.3333, [72.94, 127.65]);
    sca.setValueAtTime(3.3667, [72.94, 127.06]);
    sca.setValueAtTime(3.4000, [103.53, 96.47]);
    sca.setValueAtTime(3.4333, [131.76, 68.82]);
    sca.setValueAtTime(3.4667, [122.35, 77.06]);
    sca.setValueAtTime(3.5000, [122.35, 77.06]);
    sca.setValueAtTime(3.5333, [122.35, 77.06]);
    sca.setValueAtTime(3.5667, [114.71, 85.88]);
    sca.setValueAtTime(3.6000, [104.71, 94.71]);
    sca.setValueAtTime(3.6333, [96.47, 102.35]);
    sca.setValueAtTime(3.6667, [96.47, 102.35]);
    sca.setValueAtTime(3.7000, [78.82, 121.18]);
    sca.setValueAtTime(3.7333, [71.76, 130.0]);
    sca.setValueAtTime(3.7667, [77.06, 123.53]);
    sca.setValueAtTime(3.8000, [83.53, 116.47]);
    sca.setValueAtTime(3.8333, [83.53, 116.47]);
    sca.setValueAtTime(3.8667, [83.53, 116.47]);
    sca.setValueAtTime(3.9000, [83.53, 116.47]);
    sca.setValueAtTime(3.9333, [83.53, 116.47]);
    sca.setValueAtTime(3.9667, [89.41, 110.0]);
    sca.setValueAtTime(4.0000, [95.29, 104.71]);
    sca.setValueAtTime(4.0333, [95.29, 104.71]);
    sca.setValueAtTime(4.0667, [91.18, 109.41]);
    sca.setValueAtTime(4.1000, [88.24, 111.18]);
    sca.setValueAtTime(4.1333, [88.24, 111.18]);
    sca.setValueAtTime(4.1667, [87.06, 111.76]);
    sca.setValueAtTime(4.2000, [85.88, 114.71]);
    sca.setValueAtTime(4.2333, [83.53, 116.47]);
    sca.setValueAtTime(4.2667, [81.18, 118.24]);
    sca.setValueAtTime(4.3000, [81.18, 118.24]);
    sca.setValueAtTime(4.3333, [81.18, 118.24]);
    sca.setValueAtTime(4.3667, [77.65, 122.35]);
    sca.setValueAtTime(4.4000, [75.29, 124.12]);
    sca.setValueAtTime(4.4333, [74.12, 126.47]);
    sca.setValueAtTime(4.4667, [74.12, 126.47]);
    sca.setValueAtTime(4.5000, [71.76, 128.24]);
    sca.setValueAtTime(4.5333, [70.59, 130.0]);
    sca.setValueAtTime(4.5667, [68.82, 131.76]);
    sca.setValueAtTime(4.6000, [97.65, 98.82]);
    sca.setValueAtTime(4.6333, [97.65, 98.82]);
    sca.setValueAtTime(4.6667, [128.82, 71.76]);
    sca.setValueAtTime(4.7000, [124.71, 75.29]);
    sca.setValueAtTime(4.7333, [115.29, 84.12]);
    sca.setValueAtTime(4.7667, [106.47, 92.94]);
    sca.setValueAtTime(4.8000, [106.47, 92.94]);
    sca.setValueAtTime(4.8333, [97.65, 102.35]);
    sca.setValueAtTime(4.8667, [89.41, 110.59]);
    sca.setValueAtTime(4.9000, [80.59, 119.41]);
    sca.setValueAtTime(4.9333, [73.53, 127.65]);
    sca.setValueAtTime(4.9667, [73.53, 127.65]);
    sca.setValueAtTime(5.0000, [74.71, 125.88]);
    sca.setValueAtTime(5.0333, [81.76, 118.24]);
    sca.setValueAtTime(5.0667, [88.24, 111.76]);
    sca.setValueAtTime(5.1000, [95.29, 104.71]);
    sca.setValueAtTime(5.1333, [95.29, 104.71]);
    sca.setValueAtTime(5.1667, [98.82, 101.18]);
    sca.setValueAtTime(5.2000, [92.35, 107.06]);
    sca.setValueAtTime(5.2333, [92.35, 107.06]);
    sca.setValueAtTime(5.2667, [90.0, 110.0]);
    sca.setValueAtTime(5.3000, [88.24, 111.76]);
    sca.setValueAtTime(5.3333, [88.24, 111.76]);
    sca.setValueAtTime(5.3667, [81.76, 117.65]);
    sca.setValueAtTime(5.4000, [78.82, 121.18]);
    sca.setValueAtTime(5.4333, [76.47, 123.53]);
    sca.setValueAtTime(5.4667, [74.12, 127.06]);
    sca.setValueAtTime(5.5000, [74.12, 127.06]);
    sca.setValueAtTime(5.5333, [74.12, 127.06]);
    sca.setValueAtTime(5.5667, [68.24, 131.76]);
    sca.setValueAtTime(5.6000, [97.65, 102.35]);
    sca.setValueAtTime(5.6333, [128.82, 71.18]);
    sca.setValueAtTime(5.6667, [128.82, 71.18]);
    sca.setValueAtTime(5.7000, [125.29, 75.29]);
    sca.setValueAtTime(5.7333, [115.29, 84.71]);
    sca.setValueAtTime(5.7667, [105.88, 92.94]);
    sca.setValueAtTime(5.8000, [97.65, 101.76]);
    sca.setValueAtTime(5.8333, [89.41, 110.59]);
    sca.setValueAtTime(5.8667, [89.41, 110.59]);
    sca.setValueAtTime(5.9000, [81.18, 118.82]);
    sca.setValueAtTime(5.9333, [72.94, 128.24]);
    sca.setValueAtTime(5.9667, [75.88, 125.88]);
    sca.setValueAtTime(6.0000, [81.76, 118.82]);
    sca.setValueAtTime(6.0333, [87.65, 112.35]);
    sca.setValueAtTime(6.0667, [87.65, 112.35]);
    sca.setValueAtTime(6.1000, [95.29, 104.12]);
    sca.setValueAtTime(6.1333, [100.59, 98.24]);
    sca.setValueAtTime(6.1667, [105.29, 94.71]);
    sca.setValueAtTime(6.2000, [108.24, 91.76]);
    sca.setValueAtTime(6.2333, [112.35, 88.24]);
    sca.setValueAtTime(6.2667, [112.35, 88.24]);
    sca.setValueAtTime(6.3000, [114.71, 85.29]);
    sca.setValueAtTime(6.3333, [118.24, 81.76]);
    sca.setValueAtTime(6.3667, [121.76, 78.82]);
    sca.setValueAtTime(6.4000, [124.71, 75.29]);
    sca.setValueAtTime(6.4333, [124.71, 75.29]);
    sca.setValueAtTime(6.4667, [128.24, 68.24]);
    sca.setValueAtTime(6.5000, [131.76, 69.41]);
    sca.setValueAtTime(6.5333, [128.24, 72.94]);
    sca.setValueAtTime(6.5667, [123.53, 76.47]);
    sca.setValueAtTime(6.6000, [120.0, 80.0]);
    sca.setValueAtTime(6.6333, [116.47, 84.12]);
    sca.setValueAtTime(6.6667, [116.47, 84.12]);
    sca.setValueAtTime(6.7000, [112.94, 87.65]);
    sca.setValueAtTime(6.7333, [108.24, 91.76]);
    sca.setValueAtTime(6.7667, [104.71, 95.29]);
    sca.setValueAtTime(6.8000, [101.18, 98.82]);
    sca.setValueAtTime(6.8333, [101.18, 98.82]);
    sca.setValueAtTime(6.8667, [100.0, 100.0]);
    sca.setValueAtTime(6.9000, [98.82, 100.0]);
    sca.setValueAtTime(6.9333, [100.0, 100.0]);
    sca.setValueAtTime(6.9667, [98.82, 100.0]);
    sca.setValueAtTime(7.0000, [100.59, 99.41]);
    sca.setValueAtTime(7.0333, [98.82, 100.0]);
    sca.setValueAtTime(7.0667, [98.82, 100.0]);
    sca.setValueAtTime(7.1000, [100.0, 100.0]);
    sca.setValueAtTime(7.1333, [100.0, 101.18]);
    sca.setValueAtTime(7.1667, [100.0, 97.65]);
    sca.setValueAtTime(7.2000, [100.0, 100.0]);
    sca.setValueAtTime(7.2333, [100.0, 100.0]);
    sca.setValueAtTime(7.2667, [99.41, 100.0]);
    sca.setValueAtTime(7.3000, [97.65, 100.0]);
    sca.setValueAtTime(7.3333, [94.12, 100.0]);
    sca.setValueAtTime(7.3667, [90.59, 99.41]);
    sca.setValueAtTime(7.4000, [90.59, 99.41]);
    sca.setValueAtTime(7.4333, [87.06, 99.41]);
    sca.setValueAtTime(7.4667, [83.53, 100.0]);
    sca.setValueAtTime(7.5000, [78.82, 100.0]);
    sca.setValueAtTime(7.5333, [74.12, 100.0]);
    sca.setValueAtTime(7.5667, [74.12, 100.0]);
    sca.setValueAtTime(7.6000, [71.76, 100.0]);
    sca.setValueAtTime(7.6333, [64.71, 100.0]);
    sca.setValueAtTime(7.6667, [64.71, 100.0]);
    sca.setValueAtTime(7.7000, [61.18, 100.59]);
    sca.setValueAtTime(7.7333, [61.18, 100.59]);
    sca.setValueAtTime(7.7667, [55.29, 98.82]);
    sca.setValueAtTime(7.8000, [55.29, 98.82]);
    sca.setValueAtTime(7.8333, [52.94, 95.88]);
    sca.setValueAtTime(7.8667, [45.88, 94.71]);
    sca.setValueAtTime(7.9000, [38.82, 94.12]);
    sca.setValueAtTime(7.9333, [31.18, 91.76]);
    sca.setValueAtTime(7.9667, [31.18, 91.76]);
    sca.setValueAtTime(8.0000, [23.53, 84.71]);
    sca.setValueAtTime(8.0333, [16.47, 72.35]);
    sca.setValueAtTime(8.0667, [9.41, 54.12]);
    sca.setValueAtTime(8.4333, [99.41, 97.65]);
    sca.setValueAtTime(8.4667, [99.41, 97.65]);
    sca.setValueAtTime(8.5000, [100.0, 97.65]);
    sca.setValueAtTime(8.5333, [100.0, 97.65]);
    sca.setValueAtTime(8.5667, [100.0, 97.65]);
    sca.setValueAtTime(8.6000, [98.82, 97.65]);
    sca.setValueAtTime(8.6333, [98.82, 97.65]);
    sca.setValueAtTime(8.6667, [100.0, 97.65]);
    sca.setValueAtTime(8.7000, [100.0, 97.65]);
    sca.setValueAtTime(8.7333, [100.0, 97.65]);
    sca.setValueAtTime(8.7667, [100.59, 97.65]);
    sca.setValueAtTime(8.8000, [100.59, 97.65]);
    sca.setValueAtTime(8.8333, [100.0, 97.65]);
    sca.setValueAtTime(8.8667, [98.82, 97.65]);
    sca.setValueAtTime(8.9000, [98.82, 97.65]);
    sca.setValueAtTime(8.9333, [98.82, 97.65]);
    sca.setValueAtTime(8.9667, [98.82, 97.65]);
    sca.setValueAtTime(9.0000, [98.82, 97.65]);
    sca.setValueAtTime(9.0333, [98.82, 97.65]);
    sca.setValueAtTime(9.0667, [98.82, 97.65]);
    sca.setValueAtTime(9.1000, [98.24, 97.65]);
    sca.setValueAtTime(9.1333, [98.24, 97.65]);
    sca.setValueAtTime(9.1667, [98.24, 97.65]);
    sca.setValueAtTime(9.2000, [98.24, 97.65]);
    sca.setValueAtTime(9.2333, [98.24, 97.65]);
    sca.setValueAtTime(9.2667, [98.24, 97.65]);
    sca.setValueAtTime(9.3000, [98.24, 97.65]);
    sca.setValueAtTime(9.3333, [98.24, 97.65]);
    sca.setValueAtTime(9.3667, [98.24, 97.65]);
    sca.setValueAtTime(9.4000, [98.24, 97.65]);
    sca.setValueAtTime(9.4333, [98.24, 97.65]);
    sca.setValueAtTime(9.4667, [98.24, 97.65]);
    sca.setValueAtTime(9.5000, [98.24, 97.65]);
    sca.setValueAtTime(9.5333, [98.24, 97.65]);
    sca.setValueAtTime(9.5667, [98.24, 97.65]);
    sca.setValueAtTime(9.6000, [98.24, 97.65]);
    sca.setValueAtTime(9.6333, [98.24, 97.65]);
    sca.setValueAtTime(9.6667, [98.24, 97.65]);
    sca.setValueAtTime(9.7000, [98.24, 97.65]);

    // ─── 6. Suavizado Easy Ease en TODOS los keyframes ───────────
    try {
        var nPos = pos.numKeys;
        for (var i = 1; i <= nPos; i++) {
            pos.setTemporalEaseAtKey(
                i,
                [new KeyframeEase(0, 33)],
                [new KeyframeEase(0, 33)]
            );
        }
        var nSca = sca.numKeys;
        for (var j = 1; j <= nSca; j++) {
            sca.setTemporalEaseAtKey(
                j,
                [new KeyframeEase(0, 33)],
                [new KeyframeEase(0, 33)]
            );
        }
    } catch(e) {
        // Easy Ease opcional - continua sin error
    }

    // ─── 7. Ordenar capas ────────────────────────────────────────
    // Aseguramos que el rectangulo teal quede DEBAJO de la elipse
    tealSolid.moveToEnd();

    app.endUndoGroup();

    // ─── 8. Abrir en visor ───────────────────────────────────────
    comp.openInViewer();

    alert(
        "✅ Animacion2_Elipse_Exacta creada!\n\n" +
        "Composicion : 1920x1080 @ 30.0fps\n" +
        "Duracion    : 9.73 segundos (292 frames)\n" +
        "Keyframes pos  : " + pos.numKeys + "\n" +
        "Keyframes escala: " + sca.numKeys + "\n\n" +
        "Capas:\n" +
        "  1. Elipse_Roja   (Shape Layer - elipse roja deformable)\n" +
        "  2. Rectangulo_Teal (Solid - 620x625px teal oscuro)\n\n" +
        "La animacion replica pixel-a-pixel el video animacion2.mp4"
    );

})();
