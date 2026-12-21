import React from "react";

import { SERVICES, SERVICE_GROUPS } from "../data/services";
import { useServiceModal } from "./ServiceModal";
import styles from "./Pricing.module.css";

export default function Pricing() {
  const { pricing, pricing_container, pricing_title, pricing_table, group_cell, service_row, service_btn } = styles;
  const { openService } = useServiceModal();

  return (
    <div className={pricing} id="pricing">
      <div className={pricing_container}>
        <h2 className={pricing_title}>Kainoraštis</h2>
        <div className={pricing_table}>
          <table>
            <thead>
              <tr>
                <th>Paslauga</th>
                <th>Kaina</th>
                <th>Trukmė</th>
              </tr>
            </thead>
            <tbody>
              {SERVICE_GROUPS.map((group) => (
                <React.Fragment key={group}>
                  <tr>
                    <td className={group_cell} colSpan={3}>{group}</td>
                  </tr>
                  {SERVICES.filter((s) => s.group === group).map((s) => (
                    <tr key={s.name} className={service_row} onClick={() => openService(s.name)}>
                      <td>
                        <button
                          type="button"
                          className={service_btn}
                          onClick={(e) => {
                            e.stopPropagation();
                            openService(s.name);
                          }}
                          aria-haspopup="dialog"
                          aria-label={`${s.name} – ${s.price} €, ${s.duration} min. Atidaryti aprašymą`}
                        >
                          {s.name}
                        </button>
                      </td>
                      <td>{s.price}&nbsp;&euro;</td>
                      <td>{s.duration}&nbsp;min</td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
