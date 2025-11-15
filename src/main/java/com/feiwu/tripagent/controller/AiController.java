package com.feiwu.tripagent.controller;

import com.feiwu.tripagent.agent.TripMasterManus;
import com.feiwu.tripagent.app.TripPlanMasterApp;
import jakarta.annotation.Resource;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.tool.ToolCallback;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;
import reactor.core.publisher.Flux;

@RestController
@RequestMapping("/ai")
public class AiController {

    @Resource
    private TripPlanMasterApp tripPlanMasterApp;

    @Resource
    private ToolCallback[] allTools;

    @Resource
    private ChatModel dashscopeChatModel;

    @GetMapping(value = "/trip_master/chat/sse", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public Flux<String> doChatWithTripMasterSSE(String message, String chatId) {
        return tripPlanMasterApp.chatByStream(message, chatId);
    }


    /**
     * 流式调用 Manus 超级智能体
     *
     * @param message
     * @return
     */
    @GetMapping("/manus/chat")
    public SseEmitter doChatWithManus(String message) {
        TripMasterManus tripMasterManus = new TripMasterManus(allTools, dashscopeChatModel);
        return tripMasterManus.runStream(message);
    }

}
