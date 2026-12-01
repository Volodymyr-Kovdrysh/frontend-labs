import PropTypes from "prop-types";
import { signalLabels } from "./signalLabels";

function StatsBar({
  clicks,
  totalClicks,
  currentSignal,
  orientation,
  isAutomatic,
  onToggleOrientation,
  onStart,
  onStop,
  readOnly = false,
  controlsDisabled = false,
}) {
  const counts = [
    ...Object.entries(signalLabels).map(([signal, label]) => [label, clicks[signal]]),
    ["Усього натискань", totalClicks],
  ];

  return (
    <div className="card min-w-0 border border-base-300 bg-base-100">
      <div className="card-body gap-5 p-4 sm:p-6">
        <h2 className="card-title">Статистика світлофора</h2>
        <dl className={`stats grid grid-flow-row grid-cols-1 gap-px overflow-visible bg-base-300 ${readOnly ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"}`}>
          {counts.map(([label, count]) => (
            <div key={label} className="stat min-w-0 bg-base-200 p-3">
              <dt className="stat-title whitespace-normal">{label}</dt>
              <dd className="stat-value text-2xl wrap-anywhere">{count}</dd>
            </div>
          ))}
        </dl>
        <dl className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {[
            ["Активний сигнал", signalLabels[currentSignal]],
            ["Орієнтація", orientation === "vertical" ? "Вертикальна" : "Горизонтальна"],
            ["Режим", isAutomatic ? "Автоматичний" : "Ручний"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-base-content/75">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        {!readOnly && (
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary" onClick={onStart} disabled={controlsDisabled || isAutomatic}>
              Запустити
            </button>
            <button type="button" className="btn btn-error btn-outline" onClick={onStop} disabled={controlsDisabled || !isAutomatic}>
              Зупинити
            </button>
            <button type="button" className="btn btn-outline" onClick={onToggleOrientation} disabled={controlsDisabled}>
              Змінити орієнтацію
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

StatsBar.propTypes = {
  clicks: PropTypes.shape({
    red: PropTypes.number.isRequired,
    yellow: PropTypes.number.isRequired,
    green: PropTypes.number.isRequired,
  }).isRequired,
  totalClicks: PropTypes.number.isRequired,
  currentSignal: PropTypes.oneOf(["red", "yellow", "green"]).isRequired,
  orientation: PropTypes.oneOf(["vertical", "horizontal"]).isRequired,
  isAutomatic: PropTypes.bool.isRequired,
  onToggleOrientation: PropTypes.func,
  onStart: PropTypes.func,
  onStop: PropTypes.func,
  readOnly: PropTypes.bool,
  controlsDisabled: PropTypes.bool,
};

export default StatsBar;
