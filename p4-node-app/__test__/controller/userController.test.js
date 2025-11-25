import { jest } from '@jest/globals';

jest.unstable_mockModule('../../utils/generateToken.js', () => ({
  generateTokenAndSetCookie: jest.fn(),
}));
const { generateTokenAndSetCookie } = await import ('../../utils/generateToken.js');
import User from '../../models/userSchema.js';
import bcrypt from 'bcrypt';
const { userLogin, createUser, userLogout } = await import ('../../controller/userController.js');


describe('Create User', () => {
  let mockReq, mockRes, next;

  beforeEach(() => {
    mockReq = {
      body: {
        username: 'test',
        email: 'test@test.com',
        password: 'testPassword',
      },
    };

    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };

    next = jest.fn();
  });

  it('creates a new user successfully', async () => {
    const hashedPassword = 'hashedPassword';
    const mockNewUser = {
      username: 'test',
      password: hashedPassword,
      email: 'test@test.com',
    };

    User.findOne = jest.fn().mockResolvedValue(null);
    bcrypt.hash = jest.fn().mockResolvedValue(hashedPassword);
    User.prototype.save = jest.fn().mockResolvedValue(mockNewUser);

    await createUser(mockReq, mockRes, next);

    expect(bcrypt.hash).toHaveBeenCalledWith('testPassword', 10);
    expect(User.prototype.save).toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(201);
    expect(mockRes.json).toHaveBeenCalledWith({
      username: 'test',
      email: 'test@test.com',
      status: 'Success!',
      message: 'User created successfully!',
    });
  });

  it('returns Username already exist!', async () => {
    User.findOne = jest.fn().mockResolvedValue({ username: 'test' });

    await createUser(mockReq, mockRes, next);

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({
      message: 'Username already exist!',
    });
  });

  it('returns Email already exist!', async () => {
    User.findOne = jest.fn().mockResolvedValue({ email: 'test@test.com' });

    await createUser(mockReq, mockRes, next);

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({
      message: 'Email already exist!',
    });
  });

  it('catches unexpected error', async () => {
    const error = 'Internal Error';
    User.findOne = jest.fn().mockRejectedValue(error);

    await createUser(mockReq, mockRes, next);

    expect(next).toHaveBeenCalledWith('Internal Error');
  });
});

describe('User Login', () => {
  let mockReq, mockRes, next;

  beforeEach(() => {
    mockReq = {
      body: {
        username: 'test',
        password: 'testPassword',
      },
    };

    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    next = jest.fn();
  });

  it('can login a user', async () => {
    const user = {
      _id: '123',
      username: 'test',
      email: 'test@test.com',
      password: 'hashedPassword',
    };

    User.findOne = jest.fn().mockResolvedValue(user);
    bcrypt.compare = jest.fn().mockResolvedValue(true);

    await userLogin(mockReq, mockRes, next);

    expect(User.findOne).toHaveBeenCalled();
    expect(bcrypt.compare).toHaveBeenCalledWith('testPassword', 'hashedPassword');
    expect(generateTokenAndSetCookie).toHaveBeenCalledWith({ id: '123' }, mockRes);
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith({
      status: 'Success!',
      message: 'Login successful!',
    });
  });

  it('shows Invalid password if password is incorrect', async () => {
    User.findOne = jest.fn().mockResolvedValue({
      _id: '123',
      username: 'test',
      password: 'hashedPassword',
    });
    bcrypt.compare = jest.fn().mockResolvedValue(false);

    await userLogin(mockReq, mockRes, next);

    expect(mockRes.status).toHaveBeenCalledWith(401);
    expect(mockRes.json).toHaveBeenCalledWith({
      message: 'Invalid password!',
    });
  });

  it('returns user not found', async () => {
    User.findOne = jest.fn().mockResolvedValue(null);

    await userLogin(mockReq, mockRes, next);

    expect(mockRes.status).toHaveBeenCalledWith(401);
    expect(mockRes.json).toHaveBeenCalledWith({
      message: 'User not found!',
    });
  });

  it('catches unexpected error', async () => {
    const error = 'Internal Error';
    User.findOne = jest.fn().mockRejectedValue(error);

    await userLogin(mockReq, mockRes, next);

    expect(next).toHaveBeenCalledWith('Internal Error');
  });
});

describe('User Logout', () => {
  let mockReq, mockRes, next;

  beforeEach(() => {
    mockReq = {
      body: {
        username: 'test',
        email: 'test@test.com',
        password: 'testPassword',
      },
    };

    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
      cookie: jest.fn().mockReturnThis(),
    };

    next = jest.fn();
  });

  it('logs out a user', async () => {
  
    await userLogout(mockReq, mockRes, next);
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith({ 
      status: 'Success!',
      message: 'Logout successful!'
    });
  });

  it('catches unexpected error', async () => {
    const error = 'Internal Error';
    mockRes.cookie.mockImplementation(() => {
      throw error;
    });

    await userLogout(mockReq, mockRes, next);

    expect(next).toHaveBeenCalledWith('Internal Error');
  });
});