var box = document.getElementById("drawingBox");
        
        var isDrawing = false;
        var currentLine = null;

        box.addEventListener("mousedown", startDrawing);
        box.addEventListener("mousemove", drawStuff);
        box.addEventListener("mouseup", stopDrawing);
        box.addEventListener("mouseleave", stopDrawing);

        function startDrawing(event) {
            isDrawing = true;

            currentLine = document.createElementNS("http://www.w3.org/2000/svg", "path");
            
            currentLine.setAttribute("stroke", "black");
            currentLine.setAttribute("stroke-width", "3");
            currentLine.setAttribute("fill", "none");

            var x = event.offsetX;
            var y = event.offsetY;

            currentLine.setAttribute("d", "M " + x + " " + y);

            box.appendChild(currentLine);
        }

        function drawStuff(event) {
            if (isDrawing == true) {
                var x = event.offsetX;
                var y = event.offsetY;

                var oldPath = currentLine.getAttribute("d");

                var newPath = oldPath + " L " + x + " " + y;

                currentLine.setAttribute("d", newPath);
            }
        }

        function stopDrawing() {
            isDrawing = false;
        }

        function clearBoard() {
            box.innerHTML = "";
        }
