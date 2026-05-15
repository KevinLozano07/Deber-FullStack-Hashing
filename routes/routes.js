import express from "express";
import bcrypt from "bcrypt";

const router = express.Router();

// Simulación de BD
const users = [];

// Registrar
router.post("/register", async (req, res) => {
  try {

    const { username, password } = req.body; // Extraemos username y password del body enviado en la petición

    // Validación
    if (!username || !password) { //Primer if que comprobara que no falte de enviar los datos a las variables "username" y "password"
      return res.status(400).json({ // Si falta username o password, devuelve error 400
        message: "Faltan datos" 
      });
    }

    // Usuario existente
    const userExists = users.find(
      user => user.username === username  //Simple extra que busca si el usuario que estamos a punto de enviar ya existe en nuestro users
    );

    if (userExists) {
      return res.status(409).json({
        message: "El usuario ya existe"
      });
    }

    // Hash
    const hashedPassword = await bcrypt.hash(  //usando el "bcrypt.hash" pedimos que de "password" se genere el hash  
      password,
      10 // Numero del valor de const
    );

    console.log();
    console.log("Contraseña original: " + password); //Muestra la contraseña
    console.log();
    console.log("El hash de la contraseña dio: " + hashedPassword); //Muestra el hash

    // Guardar
    const newUser = {
      username,
      password: hashedPassword
    }; //nueva variable que contendra el usuario y el hash

    users.push(newUser); //mandamos la variable de "newUser" a nuestro users

    res.status(201).json({
      message: "Usuario registrado"
    });

  } catch (error) {

    res.status(500).json({
      message: "Error del servidor"
    });

  }
});

// Login
router.post("/login", async (req, res) => {

  const { username, password } = req.body;

  // Buscar usuario
  const user = users.find(
    user => user.username === username //usando el users.find buscamos dentro de users si el username enviado por el usario coincide con algun username dentro de users
  );

  if (!user) { //Si no se encuentra ningun username que coincida user pasa a tener como valor "undefined" y se ejecuta el if
    return res.status(404).json({
      message: "Usuario no encontrado"
    });
  }

  // Comparar password
  const match = await bcrypt.compare( //usando la funcion de "bcrypt.compare" se pide que se compare la contraseña enviada por el usuario co el hash guardado
    password,
    user.password
  ); // Si el hash comparado es correcto match tendra un valor de true

  if (!match) { //en caso match sea false se ejecuta el if
    return res.status(401).json({
      message: "Contraseña incorrecta"
    });
  }

  res.json({ // si ningun if de advertencia se ejecuto se mostrara que el login fue correcto
    message: "Login correcto"
  });

});

export default router;