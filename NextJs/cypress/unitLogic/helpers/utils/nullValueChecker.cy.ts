import nullValueChecker from "helpers/utils/nullValueChecker";

describe('nullValueChecker', () => {
    it('should return "-" for null values', () => {
      const result = nullValueChecker(null);
      expect(result).to.equal('-');
    });
  
    it('should return "-" for undefined values', () => {
      const result = nullValueChecker(undefined);
      expect(result).to.equal('-');
    });
  
    it('should return the value itself if it is not null or undefined', () => {
      const result = nullValueChecker('some value');
      expect(result).to.equal('some value');
    });
  
    it('should call onSuccess with the correct arguments if provided', () => {
      const mockOnSuccess = cy.stub().returns('Success!');
      const result = nullValueChecker('test', mockOnSuccess, ['extraParam']);
      
      expect(mockOnSuccess).to.have.been.calledOnceWith('test', 'extraParam');
      expect(result).to.equal('Success!');
    });
  
    it('should call onSuccess without params if no extra params are provided', () => {
      const mockOnSuccess = cy.stub().returns('Success!');
      const result = nullValueChecker('test', mockOnSuccess);
      
      expect(mockOnSuccess).to.have.been.calledOnceWith('test');
      expect(result).to.equal('Success!');
    });
  });
  