import PropTypes from "prop-types";

const variants = {
  loading: "alert-info",
  error: "alert-error",
  success: "alert-success",
};

export default function AsyncStatus({ status, children, onRetry }) {
  return (
    <div className={`alert flex flex-wrap items-center gap-3 ${variants[status]}`}>
      {status === "loading" && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
      <p className="min-w-0 flex-1 wrap-anywhere" role={status === "error" ? "alert" : "status"}>
        {children}
      </p>
      {onRetry && (
        <button type="button" className="btn btn-neutral btn-sm" onClick={onRetry}>
          Повторити
        </button>
      )}
    </div>
  );
}

AsyncStatus.propTypes = {
  status: PropTypes.oneOf(["loading", "error", "success"]).isRequired,
  children: PropTypes.node.isRequired,
  onRetry: PropTypes.func,
};
