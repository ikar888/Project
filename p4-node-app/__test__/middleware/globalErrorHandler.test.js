import {jest} from '@jest/globals';
import globalErrorHandler from '../../middleware/errorHandler';

describe('Global Error Handler', () => {
  let mockError, mockReq, mockRes, next;

  beforeEach(() => {
    mockError = 'Internal Error';
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    }
  });

  it('shows the global error message', () => {
    console.error = jest.fn();

    globalErrorHandler(mockError, mockReq, mockRes, next);

    expect(console.error).toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(500);
    expect(mockRes.json).toHaveBeenCalledWith({
      message: "Internal Error"
    })
  });
});