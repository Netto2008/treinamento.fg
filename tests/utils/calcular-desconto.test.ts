import { describe, expect, it } from 'vitest';

import { calcularDesconto } from '@/utils/calcular-desconto';

describe('calcularDesconto', () => {
  it('deve calcular 10% de desconto em 100', () => {
    const resultado = calcularDesconto(100, 10);

    expect(resultado).toBe(90);
  });

  it('deve calcular corretamente com diferentes percentuais', () => {
    expect(calcularDesconto(200, 20)).toBe(160);
    expect(calcularDesconto(50, 50)).toBe(25);
    expect(calcularDesconto(100, 0)).toBe(100);
  });

  it('deve retornar 0 com 100% de desconto', () => {
    expect(calcularDesconto(100, 100)).toBe(0);
  });

  it('deve funcionar com valores decimais', () => {
    expect(calcularDesconto(99.99, 10)).toBeCloseTo(89.991);
  });
});
