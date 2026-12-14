package com.abolore.ledger_pay.payment.service;

import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.abolore.ledger_pay.payment.dashboard.DashboardDateRange;
import com.abolore.ledger_pay.payment.dashboard.DashboardDateRangeFactory;
import com.abolore.ledger_pay.payment.dashboard.DashboardPeriod;
import com.abolore.ledger_pay.payment.dashboard.PaymentTrendProjection;
import com.abolore.ledger_pay.payment.dashboard.PaymentTrendResponse;
import com.abolore.ledger_pay.payment.dto.PaymentDashboardSummaryResponse;
import com.abolore.ledger_pay.payment.dto.PaymentVolumeResponse;
import com.abolore.ledger_pay.payment.dto.RecentPaymentResponse;
import com.abolore.ledger_pay.payment.entity.Payment;
import com.abolore.ledger_pay.payment.entity.PaymentDashboardProjection;
import com.abolore.ledger_pay.payment.entity.PaymentStatus;
import com.abolore.ledger_pay.payment.entity.PaymentVolumeProjection;
import com.abolore.ledger_pay.payment.repository.PaymentRepository;

@Service
@Transactional(readOnly = true)
public class MerchantPaymentDashboardService {

        private final PaymentRepository paymentRepository;
        private final DashboardDateRangeFactory dashboardDateRangeFactory;

        public MerchantPaymentDashboardService(PaymentRepository paymentRepository,
                        DashboardDateRangeFactory dashboardDateRangeFactory) {
                this.paymentRepository = paymentRepository;
                this.dashboardDateRangeFactory = dashboardDateRangeFactory;
        }

        public PaymentDashboardSummaryResponse getDashboardSummary(UUID merchantId) {

                PaymentDashboardProjection summary = paymentRepository.getDashboardSummary(merchantId,
                                PaymentStatus.SUCCEEDED, PaymentStatus.PENDING, PaymentStatus.FAILED);

                List<PaymentVolumeProjection> getPaymentVolumes = paymentRepository.getSuccessfulPaymentVolumes(
                                merchantId,
                                PaymentStatus.SUCCEEDED);

                List<PaymentVolumeResponse> volumes = getPaymentVolumes
                                .stream()
                                .map(volume -> new PaymentVolumeResponse(volume.getCurrency(), volume.getTotalVolume()))
                                .toList();

                long total = summary.getTotalPayments();
                long successful = summary.getSuccessfulPayments();
                long pending = summary.getPendingPayments();
                long failed = summary.getFailedPayments();

                double successRate = total == 0 ? 0.0 : (successful * 100) / total;

                return new PaymentDashboardSummaryResponse(total, successful, pending, failed, successRate, volumes);
        }

        public List<RecentPaymentResponse> getRecentPayments(UUID merchantId) {

                Pageable pageable = PageRequest.of(0, 4, Sort.by(Sort.Direction.DESC, "createdAt"));

                Page<Payment> recents = paymentRepository.findAllByMerchant_Id(merchantId, pageable);

                List<RecentPaymentResponse> recentPayments = recents.getContent().stream()
                                .map(payment -> new RecentPaymentResponse(
                                                payment.getId(),
                                                payment.getReference(),
                                                payment.getAmount(),
                                                payment.getCurrency(),
                                                payment.getStatus(),
                                                payment.getCreatedAt()))
                                .toList();

                return recentPayments;
        }

        public List<PaymentTrendResponse> getPaymentTrends(UUID merchantId, DashboardPeriod period) {
                LocalDate today = LocalDate.now(ZoneOffset.UTC);

                DashboardDateRange range = dashboardDateRangeFactory.create(period, today);

                List<PaymentTrendProjection> projections = paymentRepository.getPaymentTrends(
                                merchantId,
                                range.startInstant(),
                                range.endInstant(),
                                PaymentStatus.SUCCEEDED.name(),
                                PaymentStatus.PENDING.name(),
                                PaymentStatus.FAILED.name());

                Map<LocalDate, PaymentTrendProjection> trendsByDate = projections.stream()
                                .collect(Collectors.toMap(
                                                PaymentTrendProjection::getDate,
                                                Function.identity()));

                List<PaymentTrendResponse> response = new ArrayList<>();

                for (LocalDate date = range.startDate(); date
                                .isBefore(range.endDateExclusive()); date = date.plusDays(1)) {

                        PaymentTrendProjection trend = trendsByDate.get(date);

                        if (trend == null) {
                                response.add(new PaymentTrendResponse(
                                                date, 0, 0, 0, 0));
                                continue;
                        }

                        response.add(new PaymentTrendResponse(
                                        date,
                                        trend.getTotalPayments(),
                                        trend.getSuccessfulPayments(),
                                        trend.getPendingPayments(),
                                        trend.getFailedPayments()));
                }

                return response;
        }

}
