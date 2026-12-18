
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// FY 2082/83 progressive tax bands
const taxBands = {
    Single: [
        { label: "Band 1", limit: 500000, rate: 0.01 },
        { label: "Band 2", limit: 200000, rate: 0.10 },
        { label: "Band 3", limit: 300000, rate: 0.20 },
        { label: "Band 4", limit: 1000000, rate: 0.30 },
        { label: "Band 5", limit: 3000000, rate: 0.36 },
        { label: "Additional Tax", limit: Infinity, rate: 0.39 }
    ],
    Married: [
        { label: "Band 1", limit: 600000, rate: 0.01 },
        { label: "Band 2", limit: 200000, rate: 0.10 },
        { label: "Band 3", limit: 300000, rate: 0.20 },
        { label: "Band 4", limit: 900000, rate: 0.30 },
        { label: "Band 5", limit: 3000000, rate: 0.36 },
        { label: "Additional Tax", limit: Infinity, rate: 0.39 }
    ]
};


// calculate function, if the employee is married, it selects taxBands.Married. Otherwise, it selects taxBands.Single.
function calculateTax(income, maritalStatus) {
    const bands =
        maritalStatus === "Married"
            ? taxBands.Married
            : taxBands.Single;

    let remaining = Math.max(0, income);
    let totalTax = 0;

    const breakdown = bands.map((band) => {
        const taxableAmount = Math.min(remaining, band.limit);
        const taxAmount = taxableAmount * band.rate;

        remaining -= taxableAmount;
        totalTax += taxAmount;

        return {
            ...band,
            taxableAmount,
            taxAmount
        };
    });

    return { totalTax, breakdown };
}

function formatRs(amount) {
    return `Rs. ${Math.round(amount).toLocaleString("en-IN")}`;
}

function Tax() {
    const { id } = useParams();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [monthsPaid, setMonthsPaid] = useState("12");
    const [bonus, setBonus] = useState("0");

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `http://localhost:5000/api/employees/${id}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Unable to fetch employee"
                    );
                }

                setEmployee(data);
            } catch (error) {
                console.error("Error fetching employee:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchEmployee();
    }, [id]);

    if (loading) {
        return <div className="tax-page">Loading employee information...</div>;
    }

    if (error || !employee) {
        return (
            <div className="tax-page">
                <h2>Income Tax Calculator</h2>
                <p>{error || "Employee not found."}</p>
            </div>
        );
    }

    const monthlySalary = Math.max(0, Number(employee.salary) || 0);
    const annualSalary = monthlySalary * Number(monthsPaid);
    const annualBonus = Math.max(0, Number(bonus) || 0);
    const annualIncome = annualSalary + annualBonus;

    const maritalStatus =
        employee.maritalStatus === "Married" ? "Married" : "Single";

    const { totalTax, breakdown } = calculateTax(
        annualIncome,
        maritalStatus
    );

    return (
        <div className="tax-page">
            <div className="tax-calculator-container">
                <h2>Employee Income Tax Calculator</h2>

                <p className="tax-subtitle">
                    Nepal Income Tax · Fiscal Year 2082/83
                </p>

                <div className="tax-employee-info">
                    <h3>Employee Information</h3>

                    <p>
                        <strong>Employee ID:</strong> {employee.id}
                    </p>

                    <p>
                        <strong>Employee Name:</strong> {employee.name}
                    </p>

                    <p>
                        <strong>Monthly Salary:</strong>{" "}
                        {formatRs(monthlySalary)}
                    </p>

                    <p>
                        <strong>Marital Status:</strong> {maritalStatus}
                    </p>
                </div>

                <div className="tax-input-section">
                    <h3>Income Details</h3>

                    <div className="tax-form-group">
                        <label htmlFor="monthsPaid">
                            Number of Months Paid
                        </label>

                        <select
                            id="monthsPaid"
                            value={monthsPaid}
                            onChange={(e) => setMonthsPaid(e.target.value)}
                        >
                            <option value="12">12 Months</option>
                            <option value="11">11 Months</option>
                            <option value="10">10 Months</option>
                            <option value="9">9 Months</option>
                            <option value="6">6 Months</option>
                        </select>
                    </div>

                    <div className="tax-form-group">
                        <label htmlFor="bonus">
                            Annual Bonus (Rs.)
                        </label>

                        <input
                            id="bonus"
                            type="number"
                            min="0"
                            value={bonus}
                            onChange={(e) => setBonus(e.target.value)}
                            placeholder="Enter annual bonus"
                        />
                    </div>
                </div>

                <div className="tax-summary">
                    <div className="tax-summary-item">
                        <span>Annual Salary</span>
                        <strong>{formatRs(annualSalary)}</strong>
                    </div>

                    <div className="tax-summary-item">
                        <span>Annual Bonus</span>
                        <strong>{formatRs(annualBonus)}</strong>
                    </div>

                    <div className="tax-summary-item">
                        <span>Total Annual Income</span>
                        <strong>{formatRs(annualIncome)}</strong>
                    </div>

                    <div className="tax-summary-item tax-total">
                        <span>Estimated Annual Tax</span>
                        <strong>{formatRs(totalTax)}</strong>
                    </div>

                    <div className="tax-summary-item">
                        <span>Average Monthly Tax</span>
                        <strong>{formatRs(totalTax / 12)}</strong>
                    </div>
                </div>

                <div className="tax-breakdown-section">
                    <h3>Tax Calculation Breakdown</h3>

                    <p>
                        Tax category: Resident natural person — {maritalStatus}
                    </p>

                    <div className="tax-table-wrapper">
                        <table className="tax-table">
                            <thead>
                                <tr>
                                    <th>Tax Band</th>
                                    <th>Tax Rate</th>
                                    <th>Income Taxed</th>
                                    <th>Tax Amount</th>
                                </tr>
                            </thead>

                            <tbody>
                                {breakdown.map((band) => (
                                    <tr key={band.label}>
                                        <td>{band.label}</td>

                                        <td>
                                            {(band.rate * 100).toFixed(0)}%
                                        </td>

                                        <td>
                                            {formatRs(band.taxableAmount)}
                                        </td>

                                        <td>
                                            {formatRs(band.taxAmount)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                            <tfoot>
                                <tr>
                                    <th colSpan="3">Total Estimated Tax</th>
                                    <th>{formatRs(totalTax)}</th>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>

                <p className="tax-note">
                    This is an estimate based on the entered income and
                    FY 2082/83 tax bands. Annual deductions and other
                    applicable tax adjustments are not included. Confirm
                    the applicable tax treatment before using this figure
                    for payroll.
                </p>
            </div>
        </div>
    );
}

export default Tax;
