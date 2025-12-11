const bcrypt = require('bcrypt');
const { readJson, writeJson } = require('../utils/file');

exports.login = (req, res) => {
    // tu login original
};

exports.register = async (req, res) => {
    const { name, email, password } = req.body;
    
    const users = readJson('users.json');

    // Si existe el email, volver a mostrar el formulario con error
    if (users.find(u => u.email === email)) {
        return res.render('register', { error: 'El email ya está registrado.' });
    }

    // Hash de contraseña
    const hash = await bcrypt.hash(password, 10);

    const newUser = {
        id: users.length ? users[users.length - 1].id + 1 : 1,
        name,
        email,
        password: hash,
        role: 'client'
    };

    users.push(newUser);
    writeJson('users.json', users);

    // Redirige al login del admin (o podés cambiarlo si querés)
    res.redirect('/admin/login');
};
