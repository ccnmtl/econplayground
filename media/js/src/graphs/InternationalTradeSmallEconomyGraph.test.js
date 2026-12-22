import {
    InternationalTradeSmallEconomyGraph
} from './InternationalTradeSmallEconomyGraph.js';

// Baseline curves: P = 1500 - 2Q (demand), P = 100 + 2Q (supply)
const baseline = [1500, 2, 100, 2];

const paneValues = function(functionChoice, worldPrice, tariff) {
    return InternationalTradeSmallEconomyGraph.getGraphPane(
        functionChoice, ...baseline, worldPrice, tariff
    ).map(item => item.value);
};

test('free trade outcome is at the world price', () => {
    expect(paneValues(0, 500, 0)).toEqual(['500.00', '200.00', '300.00']);
});

test('tariff outcome is at the domestic price', () => {
    const values = paneValues(2, 500, 100);
    // Demand, supply, imports, domestic price, tariff revenue
    expect(values).toEqual([
        '450.00', '250.00', '200.00', '600.00', '20000.00'
    ]);
});

test('tariff surplus figures are at the domestic price', () => {
    const values = paneValues(3, 500, 100);
    expect(values.slice(0, 4)).toEqual(
        ['450.00', '250.00', '200.00', '600.00']);
    // CS, PS, tariff revenue, TS, DWL
    expect(values.slice(4)).toEqual([
        '202500.00', '62500.00', '20000.00', '285000.00', '5000.00'
    ]);
});
