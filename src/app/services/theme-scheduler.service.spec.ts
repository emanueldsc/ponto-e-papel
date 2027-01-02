import {resolveTheme} from './theme-scheduler.service';

const campaign = {
  tema: 'natal', inicio: '2027-12-01', fim: '2027-12-25', ativo: true, prioridade: 10,
};
const calendar = {
  temaPadrao: 'normal',
  fusoHorario: 'America/Fortaleza',
  temaManual: null,
  campanhas: [campaign],
};
const date = new Date('2027-12-20T15:00Z');

describe('Calendário de temas', () => {
  it.each([
    ['2027-12-01T02:59:59Z', 'normal'],
    ['2027-12-01T03:00:00Z', 'natal'],
    ['2027-12-26T02:59:59Z', 'natal'],
    ['2027-12-26T03:00:00Z', 'normal'],
  ])('aplica as datas inclusivas de Fortaleza em %s', (instant, key) => {
    expect(resolveTheme(calendar, new Date(instant)).key).toBe(key);
  });

  it('aplica o tema manual antes da agenda e permite forçar o Normal', () => {
    for (const temaManual of ['normal', 'maes']) {
      expect(resolveTheme({...calendar, temaManual}, date).key).toBe(temaManual);
    }
  });

  it('usa o padrão configurado fora da campanha', () => {
    expect(resolveTheme({...calendar, temaPadrao: 'aulas', campanhas: []}, date).key)
      .toBe('aulas');
  });

  it('prioriza o maior número e mantém a primeira campanha em empates', () => {
    const campanhas = [
      campaign,
      {...campaign, tema: 'criancas', prioridade: 20},
      {...campaign, tema: 'aulas', prioridade: 20},
    ];
    expect(resolveTheme({...calendar, campanhas}, date).key).toBe('criancas');
  });

  it('ignora entradas inválidas ou desativadas sem perder as válidas', () => {
    const high = {...campaign, tema: 'maes', prioridade: 20};
    const campanhas = [
      null, {...high, ativo: false}, {...high, inicio: '2027-02-29'},
      {...high, fim: '2027-12-32'}, {...high, fim: '2027-11-30'},
      {...high, prioridade: '100'}, {...high, tema: 'inexistente'}, campaign,
    ];
    expect(resolveTheme({...calendar, campanhas}, date).key).toBe('natal');
  });

  it('usa Normal se os dados gerais falharem', () => {
    for (const invalid of [
      null, {}, 'erro', {...calendar, fusoHorario: 'inexistente'},
      {...calendar, temaManual: 'inexistente'}, {...calendar, campanhas: {}},
      {...calendar, temaPadrao: 'inexistente'}, {...calendar, efeitos: 'sim'},
    ]) {
      expect(resolveTheme(invalid, date).key).toBe('normal');
    }
  });
});
