import { User } from '../models/.js';

export const signup = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        
        const newUser = User.build({ name, email, password, role });
        await newUser.save();

        res.status(201).json({ message: "User created successfully", user: newUser });
    } catch (error) {
        if (error.name === 'SequelizeValidationError') {
            const errors = error.errors.map(err => err.message);
            return res.status(400).json({ validationErrors: errors });
        }
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

export const updatUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, password, role } = req.body;

        
        const [user, created] = await User.upsert(
            { id, name, email, password, role },
            { 
                validate: false 
            }
        );

        res.status(created ? 201 : 200).json({
            message: created ? "User Created" : "User Updated",
            user
        });

    } catch (error) {
        res.status(500).json({ message: "Error", error: error.message });
    }
};
//get userby email
export const getUserByEmail = async (req, res) => {
    try {
        
        const { email } = req.query;

        if (!email) {
            return res.status(400).json({ message: "Email is required in query params" });
        }

        const user = await User.findOne({ 
            where: { email } 
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ user });

    } catch (error) {
        res.status(500).json({ message: "Error", error: error.message });
    }
};

//4-retrive a user by thier pk
export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
     
        const user = await User.findByPk(id, {
            attributes: { exclude: ['role'] } 
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ user });

    } catch (error) {
        res.status(500).json({ message: "Error", error: error.message });
    }
};
