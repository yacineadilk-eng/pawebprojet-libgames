<?php
/**
 * Gestionnaire d'erreurs PHP
 * Utilise try/catch et Throwable (PHP 7+)
 */

// Activation de l'affichage des erreurs en développement
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

/**
 * Classe personnalisée pour les exceptions métier
 */
class GameStoreException extends Exception {
    private $errorCode;
    
    public function __construct($message, $code = 0, $errorCode = 'GENERAL_ERROR', Throwable $previous = null) {
        parent::__construct($message, $code, $previous);
        $this->errorCode = $errorCode;
    }
    
    public function getErrorCode() {
        return $this->errorCode;
    }
    
    public function toArray() {
        return [
            'success' => false,
            'error' => $this->getMessage(),
            'errorCode' => $this->errorCode,
            'file' => $this->getFile(),
            'line' => $this->getLine()
        ];
    }
}

/**
 * Gestionnaire d'exceptions global
 */
function globalExceptionHandler(Throwable $exception) {
    $response = [
        'success' => false,
        'error' => $exception->getMessage(),
        'type' => get_class($exception),
        'file' => $exception->getFile(),
        'line' => $exception->getLine()
    ];
    
    // Log de l'erreur
    error_log(sprintf(
        "[%s] %s: %s in %s:%d",
        date('Y-m-d H:i:s'),
        get_class($exception),
        $exception->getMessage(),
        $exception->getFile(),
        $exception->getLine()
    ));
    
    // Réponse JSON pour les appels AJAX
    if (isset($_SERVER['HTTP_X_REQUESTED_WITH']) && 
        strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) == 'xmlhttprequest') {
        header('Content-Type: application/json');
        echo json_encode($response);
    } else {
        // Affichage HTML pour les requêtes normales
        echo "<div style='background: #f8d7da; color: #721c24; padding: 20px; border: 1px solid #f5c6cb; border-radius: 5px; margin: 20px;'>";
        echo "<h2>⚠️ Une erreur est survenue</h2>";
        echo "<p><strong>Message:</strong> " . htmlspecialchars($exception->getMessage()) . "</p>";
        echo "<p><strong>Type:</strong> " . htmlspecialchars(get_class($exception)) . "</p>";
        echo "<p><strong>Fichier:</strong> " . htmlspecialchars($exception->getFile()) . "</p>";
        echo "<p><strong>Ligne:</strong> " . $exception->getLine() . "</p>";
        echo "</div>";
    }
    
    exit;
}

/**
 * Gestionnaire d'erreurs global
 */
function globalErrorHandler($errno, $errstr, $errfile, $errline) {
    // Convertir les erreurs en exceptions
    throw new ErrorException($errstr, 0, $errno, $errfile, $errline);
}

// Enregistrer les gestionnaires
set_exception_handler('globalExceptionHandler');
set_error_handler('globalErrorHandler');

/**
 * Fonction helper pour gérer les erreurs dans un bloc try/catch
 */
function handleError($callback, $errorMessage = "Une erreur est survenue") {
    try {
        return $callback();
    } catch (GameStoreException $e) {
        return [
            'success' => false,
            'error' => $e->getMessage(),
            'errorCode' => $e->getErrorCode()
        ];
    } catch (Throwable $e) {
        return [
            'success' => false,
            'error' => $errorMessage,
            'details' => $e->getMessage()
        ];
    }
}

/**
 * Fonction pour logger les erreurs dans un fichier
 */
function logError($message, $context = []) {
    $logFile = __DIR__ . '/../../logs/error.log';
    $logDir = dirname($logFile);
    
    if (!is_dir($logDir)) {
        mkdir($logDir, 0755, true);
    }
    
    $timestamp = date('Y-m-d H:i:s');
    $contextStr = !empty($context) ? json_encode($context) : '';
    $logMessage = "[$timestamp] $message $contextStr" . PHP_EOL;
    
    file_put_contents($logFile, $logMessage, FILE_APPEND);
}

?>
