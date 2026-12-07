#target illustrator

(function () {
    if (app.documents.length === 0) {
        alert("Buka dokumen Illustrator terlebih dahulu!");
        return;
    }

    var doc = app.activeDocument;
    var sel = doc.selection;

    if (sel.length !== 1) {
        alert("Pilih TEPAT 1 objek bidang yang berada di tengah grid (posisi 7,7)!");
        return;
    }

    var centerObj = sel[0];
    var CM_TO_PT = 28.3464567; // Konstanta konversi cm ke pt Illustrator

    var win = new Window("dialog", "Generator Grid 13x13 - Transisi Arah Raut");
    win.orientation = "column";
    win.alignChildren = ["fill", "top"];

    // Panel Jarak Grid dalam CM
    var pnlGrid = win.add("panel", undefined, "Ukuran Jarak Antar Kotak Grid (dalam cm)");
    pnlGrid.orientation = "column";
    pnlGrid.alignChildren = ["left", "center"];
    pnlGrid.margins = 15;

    var grpStepX = pnlGrid.add("group");
    grpStepX.add("statictext", undefined, "Jarak Horizontal per Kotak (cm):");
    var inputStepX = grpStepX.add("edittext", undefined, "2");
    inputStepX.characters = 8;

    var grpStepY = pnlGrid.add("group");
    grpStepY.add("statictext", undefined, "Jarak Vertikal per Kotak (cm):    ");
    var inputStepY = grpStepY.add("edittext", undefined, "2");
    inputStepY.characters = 8;

    // Panel Pola Transisi Arah
    var pnlMode = win.add("panel", undefined, "Pola Transisi Arah Raut Bidang");
    pnlMode.orientation = "column";
    pnlMode.alignChildren = ["left", "center"];
    pnlMode.margins = 15;

    var rbRadialOut = pnlMode.add("radiobutton", undefined, "1. Radial Memancar (Menghadap keluar dari titik tengah)");
    var rbRadialSwirl = pnlMode.add("radiobutton", undefined, "2. Radial Pusaran (Memancar + efek putaran sudut tambahan)");
    var rbWave = pnlMode.add("radiobutton", undefined, "3. Rotasi Bertahap (Sudut berputar berdasarkan jarak dari tengah)");
    rbRadialOut.value = true;

    var grpAngle = pnlMode.add("group");
    grpAngle.add("statictext", undefined, "Sudut Tambahan / Kelipatan Derajat:");
    var inputAngle = grpAngle.add("edittext", undefined, "15");
    inputAngle.characters = 6;

    // Tombol Eksekusi
    var grpBtn = win.add("group");
    grpBtn.alignment = "right";
    grpBtn.add("button", undefined, "Batal", { name: "cancel" });
    grpBtn.add("button", undefined, "Buat 13x13", { name: "ok" });

    if (win.show() !== 1) return;

    var stepX = parseFloat(inputStepX.text) * CM_TO_PT;
    var stepY = parseFloat(inputStepY.text) * CM_TO_PT;
    var extraDeg = parseFloat(inputAngle.text) || 0;

    if (isNaN(stepX) || isNaN(stepY)) {
        alert("Masukkan angka yang valid untuk jarak kotak grid.");
        return;
    }

    var originX = centerObj.left + (centerObj.width / 2);
    var originY = centerObj.top - (centerObj.height / 2);

    for (var row = -6; row <= 6; row++) {
        for (var col = -6; col <= 6; col++) {
            if (row === 0 && col === 0) continue;

            var dup = centerObj.duplicate();

            var targetX = originX + (col * stepX);
            var targetY = originY - (row * stepY);

            var angleDeg = 0;

            if (rbRadialOut.value) {
                var rad = Math.atan2(-row, col);
                angleDeg = (rad * (180 / Math.PI)) - 90;
            } else if (rbRadialSwirl.value) {
                var radSwirl = Math.atan2(-row, col);
                var dist = Math.sqrt((col * col) + (row * row));
                angleDeg = (radSwirl * (180 / Math.PI)) - 90 + (dist * extraDeg);
            } else if (rbWave.value) {
                var stepDist = Math.max(Math.abs(col), Math.abs(row));
                angleDeg = stepDist * extraDeg;
            }

            dup.rotate(angleDeg, true, true, true, true, Transformation.CENTER);

            var curX = dup.left + (dup.width / 2);
            var curY = dup.top - (dup.height / 2);
            dup.translate(targetX - curX, targetY - curY);
        }
    }

    app.redraw();
})();