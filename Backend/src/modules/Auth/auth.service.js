const { Auth } = require('../../models');
const { hashPassword, comparePassword, generateToken } = require('../../utils/encryption');

const registerUser = async (userData) => {
  const { name, email, password, role } = userData;
  
  const userExists = await Auth.findOne({ where: { email } });
  if (userExists) {
    throw new Error('User already exists');
  }

  const hashedPassword = await hashPassword(password);
  
  const user = await Auth.create({
    name,
    email,
    password: hashedPassword,
    role
  });

  return { id: user.id, name: user.name, email: user.email, role: user.role };
};

const loginUser = async (email, password) => {
  const user = await Auth.findOne({ where: { email } });
  if (!user) {
    throw new Error('Invalid credentials');
  }

  if (user.status !== 'active') {
    throw new Error('Account is inactive or blocked');
  }

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }

  const token = generateToken({ id: user.id, role: user.role });
  const refreshToken = generateToken({ id: user.id, role: user.role }, true);

  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token,
    refreshToken
  };
};

module.exports = {
  registerUser,
  loginUser
};
