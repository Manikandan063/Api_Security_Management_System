const { Auth } = require('../../models');
const { hashPassword } = require('../../utils/encryption');

const updateProfile = async (userId, data) => {
  const user = await Auth.findByPk(userId);
  if (!user) {
    throw new Error('User not found');
  }

  // Prevent email/role update via this endpoint for security (should have separate flows)
  const allowedUpdates = {
    name: data.name
  };

  if (data.password) {
    allowedUpdates.password = await hashPassword(data.password);
  }

  return await user.update(allowedUpdates);
};

module.exports = {
  updateProfile
};
