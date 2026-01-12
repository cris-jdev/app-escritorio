#include "crow_all.h"

int main()
{
    crow::SimpleApp app;

    // ==============================
    // LOGIN
    // ==============================
    CROW_ROUTE(app, "/login").methods("POST"_method)
    ([](const crow::request& req) {

        auto body = crow::json::load(req.body);
        if (!body)
        {
            return crow::response(400, "JSON inválido");
        }

        std::string processo = body["processo"].s();
        std::string cpf = body["cpf"].s();

        // SIMULAÇÃO DE VALIDAÇÃO
        if (processo == "0000000-00.0000.0.00.0000" && cpf == "12345678900")
        {
            crow::json::wvalue resposta;
            resposta["status"] = "ok";
            resposta["mensagem"] = "Login autorizado";

            return crow::response(resposta);
        }

        return crow::response(401, "Credenciais inválidas");
    });

    // ==============================
    // DADOS DO PROCESSO
    // ==============================
    CROW_ROUTE(app, "/processo").methods("GET"_method)
    ([] {

        crow::json::wvalue processo;

        processo["numero"] = "0000000-00.0000.0.00.0000";
        processo["tipo"] = "Ação Trabalhista";
        processo["tribunal"] = "TRT da 2ª Região";
        processo["vara"] = "2ª Vara do Trabalho";
        processo["status"] = "Em andamento";

        processo["faseAtual"] = 
            "O processo está aguardando sentença. "
            "No momento, não é necessária nenhuma ação do cliente.";

        processo["timeline"][0]["titulo"] = "Distribuição";
        processo["timeline"][0]["data"] = "10/01/2026";

        processo["timeline"][1]["titulo"] = "Audiência";
        processo["timeline"][1]["data"] = "02/02/2026";

        processo["timeline"][2]["titulo"] = "Aguardando Sentença";
        processo["timeline"][2]["data"] = "Em andamento";

        return crow::response(processo);
    });

    // ==============================
    // START DO SERVIDOR
    // ==============================
    app.port(18080).multithreaded().run();
}
