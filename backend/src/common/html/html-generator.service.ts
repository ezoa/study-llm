import { Injectable, Logger } from '@nestjs/common';
import { IToken } from 'src/shared/objects/token.object';

export interface UserData {
  id: string;
  email: string;
  nom: string;
  prenoms: string;
  userType: string;
  compteVerifier: boolean;
  permisVerifer: boolean;
  avatar: string;
  lastConnexion: Date;
  tokens: {
    accessToken: string;
    refreshToken: string;
    ttl: number;
    ttlRefresh: number;
  };
}

export interface ErrorData {
  message: string;
  error: string;
  timestamp: string;
  success: boolean;
}

@Injectable()
export class HtmlGeneratorService {
  private readonly logger = new Logger(HtmlGeneratorService.name);

  /**
   * Génère une page HTML de succès pour l'authentification Google
   */
  generateSuccessHtml(user: any, tokens: IToken): string {
    const userData: UserData = {
      id: user.id,
      email: user.email,
      nom: user.nom,
      prenoms: user.prenoms,
      userType: user.userType,
      compteVerifier: user.compteVerifier,
      permisVerifer: user.permisVerifer,
      avatar: user.avatar,
      lastConnexion: user.lastConnexion,
      tokens: {
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        ttl: tokens.ttl,
        ttlRefresh: tokens.ttlRefresh
      }
    };

    return this.generateHtml({
      title: 'Connexion Google - Succès',
      icon: '✓',
      iconColor: '#4CAF50',
      heading: 'Connexion réussie !',
      message: 'Fermeture automatique de la fenêtre...',
      userData,
      messageType: 'success',
      closeDelay: 1000
    });
  }

  /**
   * Génère une page HTML d'erreur pour l'authentification Google
   */
  generateErrorHtml(errorMessage: string): string {
    const errorData: ErrorData = {
      message: 'Google login failed',
      error: errorMessage,
      timestamp: new Date().toISOString(),
      success: false
    };

    return this.generateHtml({
      title: 'Connexion Google - Erreur',
      icon: '✗',
      iconColor: '#f44336',
      heading: 'Erreur de connexion',
      message: 'Fermeture automatique de la fenêtre...',
      errorData,
      messageType: 'error',
      closeDelay: 2000
    });
  }

  /**
   * Génère une page HTML générique avec les paramètres fournis
   */
  private generateHtml(params: {
    title: string;
    icon: string;
    iconColor: string;
    heading: string;
    message: string;
    userData?: UserData;
    errorData?: ErrorData;
    messageType: 'success' | 'error';
    closeDelay: number;
  }): string {
    const { title, icon, iconColor, heading, message, userData, errorData, messageType, closeDelay } = params;

    return `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        ${this.generateStyles()}
    </style>
</head>
<body>
    <div class="container">
        <div class="icon" style="color: ${iconColor}">${icon}</div>
        <h2>${heading}</h2>
        <p class="loading">${message}</p>
        <p class="error" id="errorMessage"></p>
    </div>

    <script>
        ${this.generateScript(messageType, closeDelay, userData, errorData)}
    </script>
</body>
</html>`;
  }

  /**
   * Génère les styles CSS pour les pages HTML
   */
  private generateStyles(): string {
    return `
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background-color: #f5f5f5;
        }
        .container {
            text-align: center;
            background: white;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            max-width: 400px;
        }
        .icon {
            font-size: 48px;
            margin-bottom: 20px;
        }
        .loading {
            color: #666;
            font-style: italic;
        }
        .error {
            color: #f44336;
            display: none;
        }
        .success-animation {
            animation: fadeInScale 0.5s ease-in-out;
        }
        @keyframes fadeInScale {
            from {
                opacity: 0;
                transform: scale(0.8);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
    `;
  }

  /**
   * Génère le script JavaScript pour les pages HTML
   */
  private generateScript(
    messageType: 'success' | 'error',
    closeDelay: number,
    userData?: UserData,
    errorData?: ErrorData
  ): string {
    const dataToSend = userData || errorData;
    const messageTypeUpper = messageType.toUpperCase();

    return `
        // Données à envoyer à la fenêtre parent
        const dataToSend = ${JSON.stringify(dataToSend)};
        
        // Configuration
        const CONFIG = {
            messageType: '${messageTypeUpper}',
            closeDelay: ${closeDelay},
            timeout: 10000,
            origin: window.location.origin
        };
        
        // Fonction pour envoyer le message de succès à la fenêtre parent
        function sendSuccessMessage() {
            try {
                if (window.opener) {
                    console.log('Envoi du message de succès à la fenêtre parent:', dataToSend);
                    window.opener.postMessage({
                        type: 'GOOGLE_LOGIN_SUCCESS',
                        user: dataToSend,
                        tokens: dataToSend.tokens,
                        timestamp: new Date().toISOString()
                    }, CONFIG.origin);
                    
                    // Fermer la fenêtre après le délai configuré
                    setTimeout(() => {
                        window.close();
                    }, CONFIG.closeDelay);
                } else {
                    console.error('Aucune fenêtre parent trouvée');
                    showError('Erreur: Aucune fenêtre parent trouvée');
                }
            } catch (error) {
                console.error('Erreur lors de l\\'envoi du message:', error);
                showError('Erreur lors de l\\'envoi du message: ' + error.message);
            }
        }

        // Fonction pour envoyer un message d'erreur à la fenêtre parent
        function sendErrorMessage(message, errorDetails = null) {
            try {
                if (window.opener) {
                    console.error('Envoi du message d\\'erreur à la fenêtre parent:', message);
                    window.opener.postMessage({
                        type: 'GOOGLE_LOGIN_ERROR',
                        message: message,
                        error: errorDetails || dataToSend,
                        timestamp: new Date().toISOString()
                    }, CONFIG.origin);
                    
                    // Fermer la fenêtre après le délai configuré
                    setTimeout(() => {
                        window.close();
                    }, CONFIG.closeDelay);
                } else {
                    console.error('Aucune fenêtre parent trouvée');
                    showError('Erreur: Aucune fenêtre parent trouvée');
                }
            } catch (error) {
                console.error('Erreur lors de l\\'envoi du message d\\'erreur:', error);
                showError('Erreur lors de l\\'envoi du message: ' + error.message);
            }
        }

        // Fonction pour afficher une erreur dans la page
        function showError(message) {
            const errorElement = document.getElementById('errorMessage');
            if (errorElement) {
                errorElement.textContent = message;
                errorElement.style.display = 'block';
            }
        }

        // Fonction pour écouter les messages de la fenêtre parent
        function setupMessageListener() {
            window.addEventListener('message', function(event) {
                // Vérifier l'origine pour la sécurité
                if (event.origin !== CONFIG.origin) {
                    console.warn('Message reçu d\\'une origine non autorisée:', event.origin);
                    return;
                }

                console.log('Message reçu de la fenêtre parent:', event.data);
                
                // Traiter les messages si nécessaire
                if (event.data.type === 'PING') {
                    window.opener.postMessage({
                        type: 'PONG',
                        timestamp: new Date().toISOString()
                    }, CONFIG.origin);
                }
            });
        }

        // Fonction pour ajouter une animation de chargement
        function addLoadingAnimation() {
            const container = document.querySelector('.container');
            if (container) {
                container.classList.add('success-animation');
            }
        }

        // Fonction d'initialisation
        function initialize() {
            console.log('Page ${messageType} chargée, initialisation...');
            
            // Ajouter l'animation
            addLoadingAnimation();
            
            // Configurer l'écouteur de messages
            setupMessageListener();
            
            // Envoyer le message approprié
            if (CONFIG.messageType === 'SUCCESS') {
                sendSuccessMessage();
            } else {
                sendErrorMessage(dataToSend.message || 'Erreur lors de la connexion');
            }
        }

        // Fallback en cas de problème
        function setupTimeout() {
            setTimeout(function() {
                const loadingElement = document.querySelector('.loading');
                if (loadingElement && loadingElement.style.display !== 'none') {
                    console.warn('Timeout - fermeture automatique de la fenêtre');
                    if (CONFIG.messageType === 'SUCCESS') {
                        sendErrorMessage('Timeout lors de la connexion');
                    } else {
                        sendErrorMessage('Timeout lors du traitement de l\\'erreur');
                    }
                }
            }, CONFIG.timeout);
        }

        // Initialisation quand la page est chargée
        document.addEventListener('DOMContentLoaded', function() {
            initialize();
            setupTimeout();
        });

        // Fallback pour les navigateurs qui ne supportent pas DOMContentLoaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initialize);
        } else {
            initialize();
        }
    `;
  }

  /**
   * Génère une page HTML de test pour vérifier la communication postMessage
   */
  generateTestHtml(): string {
    return `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test PostMessage</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .test-section {
            margin: 20px 0;
            padding: 15px;
            border: 1px solid #ddd;
            border-radius: 5px;
        }
        button {
            background-color: #4285f4;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 4px;
            cursor: pointer;
            margin: 5px;
        }
        button:hover {
            background-color: #357abd;
        }
        .log {
            background-color: #f8f9fa;
            border: 1px solid #e9ecef;
            padding: 10px;
            border-radius: 4px;
            margin: 10px 0;
            max-height: 200px;
            overflow-y: auto;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Test PostMessage Communication</h1>
        
        <div class="test-section">
            <h3>Test de communication</h3>
            <button onclick="testSuccess()">Simuler Succès</button>
            <button onclick="testError()">Simuler Erreur</button>
            <button onclick="clearLog()">Effacer Log</button>
        </div>

        <div class="test-section">
            <h3>Log des messages</h3>
            <div id="log" class="log"></div>
        </div>
    </div>

    <script>
        function log(message) {
            const logElement = document.getElementById('log');
            const timestamp = new Date().toLocaleTimeString();
            logElement.innerHTML += '<div>[' + timestamp + '] ' + message + '</div>';
            logElement.scrollTop = logElement.scrollHeight;
        }

        function testSuccess() {
            const testData = {
                id: 'test-123',
                email: 'test@example.com',
                nom: 'Test',
                prenoms: 'User',
                userType: 'USER',
                compteVerifier: true,
                permisVerifer: false,
                avatar: null,
                lastConnexion: new Date(),
                tokens: {
                    accessToken: 'test-access-token',
                    refreshToken: 'test-refresh-token',
                    ttl: 86400,
                    ttlRefresh: 604800
                }
            };

            if (window.opener) {
                window.opener.postMessage({
                    type: 'GOOGLE_LOGIN_SUCCESS',
                    user: testData,
                    timestamp: new Date().toISOString()
                }, window.location.origin);
                log('Message de succès envoyé');
            } else {
                log('Aucune fenêtre parent trouvée');
            }
        }

        function testError() {
            const testError = {
                message: 'Test error message',
                error: 'Test error details',
                timestamp: new Date().toISOString(),
                success: false
            };

            if (window.opener) {
                window.opener.postMessage({
                    type: 'GOOGLE_LOGIN_ERROR',
                    message: testError.message,
                    error: testError,
                    timestamp: new Date().toISOString()
                }, window.location.origin);
                log('Message d\'erreur envoyé');
            } else {
                log('Aucune fenêtre parent trouvée');
            }
        }

        function clearLog() {
            document.getElementById('log').innerHTML = '';
        }

        // Écouter les messages
        window.addEventListener('message', function(event) {
            if (event.origin !== window.location.origin) {
                log('Message reçu d\'une origine non autorisée: ' + event.origin);
                return;
            }

            log('Message reçu: ' + JSON.stringify(event.data));
        });

        log('Page de test chargée');
    </script>
</body>
</html>`;
  }
} 