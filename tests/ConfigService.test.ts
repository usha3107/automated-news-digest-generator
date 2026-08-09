import { ConfigService } from '../src/ConfigService';

describe('ConfigService (Singleton Pattern)', () => {
  beforeEach(() => {
    ConfigService.resetInstance();
  });

  test('should return the exact same object instance on multiple calls to getInstance()', () => {
    const instance1 = ConfigService.getInstance();
    const instance2 = ConfigService.getInstance();

    expect(instance1).toBe(instance2);
  });

  test('should load correct configuration settings from config.json', () => {
    const configService = ConfigService.getInstance();

    expect(configService.getApiKey()).toBeDefined();
    expect(Array.isArray(configService.getCategories())).toBe(true);
    expect(configService.getCategories().length).toBe(5);
    expect(configService.getOutputFile()).toBe('output/digest.html');
  });
});
