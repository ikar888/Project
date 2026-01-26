import {jest} from '@jest/globals';
import auth from '../../middleware/auth.js';
import jwt from 'jsonwebtoken'

describe('Authorization of token', () => {
  let mockReq, mockRes, next;

  beforeEach(() => {
    mockReq = {
      headers: {
        authorization: 'Bear testToken'
      }
    };

    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    next = jest.fn();

    process.env.JWT_SECRET = 'testJWTSecret';
  });

  it('Authorize a valid user', () => {
    jwt.verify = jest.fn(() => 'testPayload');

    auth(mockReq, mockRes, next);

    expect(jwt.verify).toHaveBeenCalledWith('testToken', 'testJWTSecret');
    expect(next).toHaveBeenCalled();
  });

  it('shows message No token provided if token is not available', () => {
    mockReq = {
      headers: {
        authorization: 'Bear '
      }
    };

    auth(mockReq, mockRes, next);

    expect(mockRes.status).toHaveBeenCalledWith(401);
    expect(mockRes.json).toHaveBeenCalledWith({
      message: 'No token provided'
    });
  });

  it('catches unexpected error', async () => {
    const error = 'Internal Error';
    jwt.verify = jest.fn(() => {throw error;});

    await auth(mockReq, mockRes, next);

    expect(next).toHaveBeenCalledWith(error);
  });
});