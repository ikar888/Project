import {jest} from '@jest/globals';
import jwt from 'jsonwebtoken';
import { generateTokenAndSetCookie } from '../../utils/generateToken';

describe('Generate Token and Set Cookies', () => {
  let mockReq, mockRes;

  beforeEach(() => {
    mockReq = {
      id: '123'
    }
  ,

  mockRes = {
    cookie: jest.fn()
  }

  process.env.JWT_SECRET = 'testJWTSecret'
  });

  it('generates a valid token', () => {
    jwt.sign = jest.fn();

    generateTokenAndSetCookie(mockReq, mockRes);

    expect(jwt.sign).toHaveBeenCalledWith({id: '123'}, 'testJWTSecret', {"expiresIn": 300});
    expect(mockRes.cookie).toHaveBeenCalled()

  });
});