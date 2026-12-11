"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { RiCalculatorLine, RiInformationLine } from "react-icons/ri";

const FIELDS = [
  { key: "printing", label: "Monthly examination & printing expenses", placeholder: "120000" },
  { key: "admin", label: "Monthly administrative processing expenses", placeholder: "80000" },
  { key: "records", label: "Monthly record-management expenses", placeholder: "50000" },
  { key: "other", label: "Other potentially reducible expenses", placeholder: "50000" },
];

const naira = (value) =>
  `₦${Number(value || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

export default function SavingsEstimator() {
  const [values, setValues] = useState({ printing: "120000", admin: "80000", records: "50000", other: "50000" });
  const total = useMemo(
    () => Object.values(values).reduce((sum, value) => sum + Number(value || 0), 0),
    [values]
  );

  return (
    <div className="estimator">
      <div className="estimator-head">
        <span className="estimator-icon"><RiCalculatorLine /></span>
        <div>
          <span className="eyebrow">Interactive estimator</span>
          <h3>Estimate your school&apos;s reducible expenses.</h3>
          <p>Start with the illustrative values below, then replace them with your school&apos;s own numbers.</p>
        </div>
      </div>

      <div className="estimator-grid">
        {FIELDS.map((field) => (
          <label key={field.key} className="estimator-field">
            <span>{field.label}</span>
            <div className="estimator-input">
              <span>₦</span>
              <input
                type="number"
                min="0"
                inputMode="numeric"
                placeholder={field.placeholder}
                value={values[field.key]}
                onChange={(event) => setValues({ ...values, [field.key]: event.target.value })}
              />
            </div>
          </label>
        ))}
      </div>

      <div className="estimator-result">
        <div>
          <span>Monthly baseline</span>
          <motion.strong key={total} initial={{ opacity: 0.5, y: 4 }} animate={{ opacity: 1, y: 0 }}>
            {naira(total)}
          </motion.strong>
        </div>
        <div>
          <span>Annualised baseline</span>
          <motion.strong key={total * 12} initial={{ opacity: 0.5, y: 4 }} animate={{ opacity: 1, y: 0 }}>
            {naira(total * 12)}
          </motion.strong>
        </div>
      </div>

      <p className="estimator-note">
        <RiInformationLine /> This is an illustrative expense estimator, not a prediction of savings. Actual results depend on the school&apos;s operations and the proportion of each cost that can be reduced.
      </p>
    </div>
  );
}
