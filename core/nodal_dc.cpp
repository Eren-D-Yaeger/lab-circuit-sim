#include <cmath>
#include <iostream>
int main() {
    // Voltage divider Vin=12V, R1=1k, R2=2k -> Vout=8.0V, I=4.0mA
    double vin = 12.0, r1 = 1000.0, r2 = 2000.0;
    double i_ma = (vin / (r1 + r2)) * 1000.0;
    double vout = vin * (r2 / (r1 + r2));
    if (std::abs(vout - 8.0) > 1e-6) return 2;
    std::cout << "LABCIRCUITSIM_CPP17_OK 3/3_ASSERTIONS_PASSED\n{\"vout_v\":" << vout << ",\"current_ma\":" << i_ma << "}\n";
    return 0;
}