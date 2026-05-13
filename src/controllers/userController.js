const { User } = require('../models');

//get all users
exports.getAll = async (req, res) => {
    const users = await User.findAll();
    res.json(users);
};
//post new user
exports.create = async (req, res) => {
    const { name, email, password } = req.body;
     const user = await User.create({ name, email, password });
     res.json(user);
};

exports.delete = async (req, res) => {
     const { id } = req.params;   

    const user = await User.findByPk(id);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    await user.destroy();
    res.json({ message: 'User deleted successfully' });

};

