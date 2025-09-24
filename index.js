// Vertex shader source
const vertexShaderSource = `#version 300 es
      precision mediump float;

      in vec2 aCoordinates;

      void main(void) {
        gl_Position = vec4(aCoordinates, 0, 1);
        gl_PointSize = 10.0;
      }
`;

// Fragment shader source
const fragmentShaderSource = `#version 300 es
        precision mediump float;

        out vec4 fragColor;
        uniform vec4 uColor;

        void main(void) {
          //fragColor = vec4(1,0,1,1);
          fragColor = uColor;
      }
`;

var canvas, gl;
var colorLocation;
var vertex_buffer;

// Game objects
var ball;
var player1;
var player2;

// HTML element to show points
var pointsElement;

// HTML element to show paused state
var pausedStateElement;

// HTML element to show game ended state
var endedStateElement;

// Game states
var playing = false;
var ended = false;

function init() {
  // ============ STEP 1: Creating a canvas=================
  canvas = document.getElementById("my_Canvas");
  gl = canvas.getContext("webgl2");

  pointsElement = document.getElementById("points");

  //========== STEP 2: Create and compile shaders ==========

  // Create a vertex shader object
  const vertShader = gl.createShader(gl.VERTEX_SHADER);

  // Attach vertex shader source code
  gl.shaderSource(vertShader, vertexShaderSource);

  // Compile the vertex shader
  gl.compileShader(vertShader);
  if (!gl.getShaderParameter(vertShader, gl.COMPILE_STATUS)) {
    console.log("vertShader: " + gl.getShaderInfoLog(vertShader));
  }

  // Create fragment shader object
  const fragShader = gl.createShader(gl.FRAGMENT_SHADER);

  // Attach fragment shader source code
  gl.shaderSource(fragShader, fragmentShaderSource);

  // Compile the fragmentt shader
  gl.compileShader(fragShader);
  if (!gl.getShaderParameter(fragShader, gl.COMPILE_STATUS)) {
    console.log("fragShader: " + gl.getShaderInfoLog(fragShader));
  }

  // Create a shader program object to store
  // the combined shader program
  const shaderProgram = gl.createProgram();

  // Attach a vertex shader
  gl.attachShader(shaderProgram, vertShader);

  // Attach a fragment shader
  gl.attachShader(shaderProgram, fragShader);

  // Link both programs
  gl.linkProgram(shaderProgram);

  // Use the combined shader program object
  gl.useProgram(shaderProgram);

  //======== STEP 3: Create buffer objects and associate shaders ========

  // Create an empty buffer object to store the vertex buffer
  vertex_buffer = gl.createBuffer();

  // Bind vertex buffer object
  gl.bindBuffer(gl.ARRAY_BUFFER, vertex_buffer);

  // Get the attribute location
  const coordLocation = gl.getAttribLocation(shaderProgram, "aCoordinates");

  // Point an attribute to the currently bound VBO
  gl.vertexAttribPointer(coordLocation, 2, gl.FLOAT, false, 0, 0);

  // Enable the attribute
  gl.enableVertexAttribArray(coordLocation);

  // Unbind the buffer
  gl.bindBuffer(gl.ARRAY_BUFFER, null);

  // look up uniform locations
  colorLocation = gl.getUniformLocation(shaderProgram, "uColor");

  // Initialize game objects
  // Game ball
  ball = {
    x: 0,
    y: 0,
    width: 0.1,
    height: 0.1,
    color: [0, 0, 1, 1],
    speedX: 0.01,
    speedY: -0.01,
  };

  // Left side player
  player1 = {
    x: -0.8,
    y: -0.3,
    width: 0.1,
    height: 0.4,
    color: [1, 0, 0, 1],
    movement: 0,
    points: 0,
  };

  // Right side player
  player2 = {
    x: 0.7,
    y: 0.3,
    width: 0.1,
    height: 0.4,
    color: [1, 0, 1, 1],
    movement: 0,
    points: 0
  };

  // Invoke `processKey` on the `onkeydown` event
  document.onkeydown = onKeyDown;
  document.onkeyup = onKeyUp;

  // listeners for mobile events
  canvas.addEventListener("touchstart", onTouchStart, { passive: false });
  canvas.addEventListener("touchmove", onTouchMove, { passive: false });
  canvas.addEventListener("touchend", onTouchEnd, { passive: false });

  var prevTouchY;

  // eventos en el móvil
  function onTouchStart(e) {
    e.preventDefault();
    const touchobj = e.changedTouches[0]; // first finger
    prevTouchY = parseInt(touchobj.clientY);
  }

  function onTouchMove(e) {
    e.preventDefault();
    const touchobj = e.changedTouches[0]; // first touch
    const touchY = parseInt(touchobj.clientY);
    const difY = touchY - prevTouchY;
    player1.movement = -difY * 0.005;
    prevTouchY = touchY;
  }

  function onTouchEnd(e) {
    e.preventDefault();
    player1.movement = 0;
  }

  // Process key events by updating global orientation values
  function onKeyDown(key) {
    key.preventDefault();
    switch (key.keyCode) {
      // up arrow
      case 38: {
        if (playing) {
          player2.movement = 0.02;
        }
        break;
      }
      // dowm arrow
      case 40: {
        if (playing) {
          player2.movement = -0.02;
        }
        break;
      }
      // w
      case 87: {
        if (playing) {
          player1.movement = 0.02;
        }
        break
      }
      // d
      case 83: {
        if (playing) {
          player1.movement = -0.02;
        }
        break;
      }
      // spacebar to start the game
      case 32: {
        if (ended) {
          player1.points = 0;
          player2.points = 0;
          ended = false;
        }
        playing = !playing;
        break;
      }
    }
  }

  // Stop the movement when key is released
  function onKeyUp(key) {
    if (key.keyCode === 38 || key.keyCode === 40) {
      player2.movement = 0;
    } else if (key.keyCode === 87 || key.keyCode === 83) {
      player1.movement = 0;
    }
  }
}

function render() {
  //========= STEP 4: Create the geometry and draw ===============

  // Clear the canvas
  gl.clearColor(0.8, 1.0, 0.5, 1.0);

  // Clear the color buffer bit
  gl.clear(gl.COLOR_BUFFER_BIT);

  // Set the view port
  gl.viewport(0, 0, canvas.width, canvas.height);

  // Bind appropriate array buffer to it
  gl.bindBuffer(gl.ARRAY_BUFFER, vertex_buffer);

  if (playing) {
    // Update ball position
    ball.x += ball.speedX;
    ball.y += ball.speedY;
  }

  // Check rebound with canvas top and bottom borders
  if (ball.y <= -1 || ball.y + ball.height >= 1) {
    ball.speedY *= -1;
  }

  // Check if right side player scores
  if (ball.x + ball.width <= -1) {
    ball.x = 0;
    ball.y = 0;
    ball.speedX = -0.01;
    player2.points++;
  }

  // Check if left side player scores
  if (ball.x >= 1) {
    ball.x = 0;
    ball.y = 0;
    ball.speedX = 0.01;
    player1.points++;
  }

  // Check if any player has reached 10 points and end the game
  if (player1.points >= 10 || player2.points >= 10) {
    playing = false;
    ended = true;
  }

  // Check ball collision with player1
  if (ball.x <= player1.x + player1.width) {
    if (checkCollision(player1, ball)) {
      ball.speedX *= -1;
      if (checkTopAndBottomCollision(player1, ball)) {
        ball.speedY *= -1;
      }
      ball.x = player1.x + player1.width;
    }
  }

  // Check ball collision with player2
  if (ball.x + ball.width >= player2.x) {
    if (checkCollision(player2, ball)) {
      ball.speedX *= -1;
      if (checkTopAndBottomCollision(player2, ball)) {
        ball.speedY *= -1;
      }
      ball.x = player2.x - ball.width
    }
  }

  // Update players position
  player1.y += player1.movement;
  player2.y += player2.movement;

  // Draw game objects
  drawRectangle(ball);
  drawRectangle(player1);
  drawRectangle(player2);

  // Update points
  pointsElement.innerHTML = `Jugador 1 ${player1.points} - ${player2.points} Jugador 2`

  // Show paused state
  pausedStateElement = document.getElementById("paused");

  if (!playing) {
    pausedStateElement.style.visibility = "visible";
  } else {
    pausedStateElement.style.visibility = "hidden";
  }

  // Show ended state
  endedStateElement = document.getElementById("ended");

  if (ended) {
    endedStateElement.style.visibility = "visible";
    endedStateElement.innerHTML = player1.points >= 10 ? "¡El jugador 1 ha ganado!" : "¡El jugador 2 ha ganado!";
    endedStateElement.innerHTML += "<br>Pulsa la barra espaciadora para jugar de nuevo";
  } else {
    endedStateElement.style.visibility = "hidden";
  }

  // Unbind the buffer
  gl.bindBuffer(gl.ARRAY_BUFFER, null);

  // start animation loop
  window.requestAnimationFrame(render);
}

function drawRectangle(r) {
  var x1 = r.x;
  var x2 = r.x + r.width;
  var y1 = r.y;
  var y2 = r.y + r.height;
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([x1, y1, x2, y1, x1, y2, x1, y2, x2, y1, x2, y2]),
    gl.STATIC_DRAW
  );
  gl.uniform4fv(colorLocation, r.color);
  gl.drawArrays(gl.TRIANGLES, 0, 6);
}

/**
 * Check if the ball collides with the side of the player
 * @param {*} player Player object
 * @param {*} ball Ball object
 * @returns true if there is a collision, false otherwise
 */
function checkCollision(player, ball) {
  return (
    (ball.y >= player.y && ball.y <= player.y + player.height) || 
    (ball.y + ball.height >= player.y && ball.y + ball.height <= player.y + player.height)
  );
}

/** Check if the ball collides with the top or bottom sides of the player
 * @param {*} player Player object
 * @param {*} ball Ball object
 * @returns true if there is a collision, false otherwise
 */
function checkTopAndBottomCollision(player, ball) {
  return (
    (ball.y + ball.height >= player.y + player.height) || (ball.y <= player.y)
  );
}

// CÓDIGO PRINCIPAL
init();
render();
