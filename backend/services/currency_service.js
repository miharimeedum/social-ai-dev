exports.convertCurrency = async (pool, targetCurrency) => {
    try {
        const [rows] = await pool.execute(
            'SELECT rate FROM currency_rates WHERE target_currency = ? LIMIT 1', 
            [targetCurrency]
        );
        if (rows.length > 0) {
            return { success: true, rate: rows[0].rate };
        }
        return { success: false, error: "Currency not supported" };
    } catch (error) {
        console.error("Currency Service Error:", error);
        throw new Error("Failed to fetch currency rate.");
    }
};