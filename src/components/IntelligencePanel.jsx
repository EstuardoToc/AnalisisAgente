import { useState, useEffect } from 'react';

const IntelligencePanel = ({ products }) => {
  const [insights, setInsights] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // AGENTE DE IA: Analiza y toma decisiones
  useEffect(() => {
    const analyzeInventory = () => {
      const newInsights = [];
      const newAlerts = [];

      // RAZONAMIENTO 1: Productos con stock bajo
      const lowStockProducts = products.filter(p => p.stock < 10);
      if (lowStockProducts.length > 0) {
        newAlerts.push({
          type: 'warning',
          message: `📦 ${lowStockProducts.length} productos con stock bajo`,
          details: lowStockProducts.map(p => `${p.name} (${p.stock} unidades)`),
          action: 'Reabastecer inventario'
        });
      }

      // RAZONAMIENTO 2: Productos perecederos próximos a vencer (simulado)
      const perishableProducts = products.filter(p => p.isPerishable);
      if (perishableProducts.length > 0) {
        newInsights.push({
          type: 'info',
          message: `🕒 ${perishableProducts.length} productos perecederos en inventario`,
          recommendation: 'Priorizar venta y verificar fechas de caducidad'
        });
      }

      // RAZONAMIENTO 3: Productos más caros
      if (products.length > 0) {
        const mostExpensive = products.reduce((max, p) => 
          parseFloat(p.price) > parseFloat(max.price) ? p : max
        );
        newInsights.push({
          type: 'success',
          message: `💰 Producto de mayor valor: ${mostExpensive.name}`,
          recommendation: `Mantener stock controlado ($${mostExpensive.price})`
        });
      }

      // RAZONAMIENTO 4: Análisis de categorías
      const categoryCount = products.reduce((acc, p) => {
        acc[p.category] = (acc[p.category] || 0) + 1;
        return acc;
      }, {});

      Object.entries(categoryCount).forEach(([category, count]) => {
        newInsights.push({
          type: 'analysis',
          message: `📊 Categoría ${category}: ${count} productos`,
          recommendation: count < 2 ? 'Considerar diversificar esta categoría' : 'Categoría balanceada'
        });
      });

      setInsights(newInsights);
      setAlerts(newAlerts);
    };

    analyzeInventory();
  }, [products]);

  return (
    <div className="intelligence-panel">
      <h3>🧠 Panel de Inteligencia - Agente IA</h3>
      
      {/* Alertas urgentes */}
      {alerts.length > 0 && (
        <div className="alerts-section">
          <h4>🚨 Alertas del Sistema</h4>
          {alerts.map((alert, index) => (
            <div key={index} className={`alert alert-${alert.type}`}>
              <strong>{alert.message}</strong>
              <div className="alert-details">
                {alert.details && alert.details.map((detail, i) => (
                  <div key={i}>• {detail}</div>
                ))}
              </div>
              <div className="alert-action">💡 {alert.action}</div>
            </div>
          ))}
        </div>
      )}

      {/* Insights y recomendaciones */}
      <div className="insights-section">
        <h4>💡 Análisis Inteligente</h4>
        {insights.length > 0 ? (
          insights.map((insight, index) => (
            <div key={index} className={`insight insight-${insight.type}`}>
              <div className="insight-message">{insight.message}</div>
              <div className="insight-recommendation">📝 {insight.recommendation}</div>
            </div>
          ))
        ) : (
          <div className="no-insights">No hay datos para analizar</div>
        )}
      </div>

      {/* Resumen del agente */}
      <div className="agent-summary">
        <h4>🤖 Resumen del Agente IA</h4>
        <div className="summary-stats">
          <div className="stat">
            <span className="stat-number">{products.length}</span>
            <span className="stat-label">Productos totales</span>
          </div>
          <div className="stat">
            <span className="stat-number">
              {products.filter(p => p.stock < 10).length}
            </span>
            <span className="stat-label">Stock bajo</span>
          </div>
          <div className="stat">
            <span className="stat-number">
              {products.filter(p => p.isPerishable).length}
            </span>
            <span className="stat-label">Perecederos</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntelligencePanel;