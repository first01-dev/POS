import { Item } from '@/services/StyleUtils'
import {
  AccountBalanceWalletRounded,
  CircleRounded,
  CreditCardRounded,
  PaidOutlined,
  QrCode2Rounded,
} from '@mui/icons-material'
import { Box, Button, Typography } from '@mui/material'
import Grid from '@mui/material/Grid'

import * as React from 'react'

import { PaymentInfo, PaymentSelection } from '../models/type'

import { OrderSentType } from '../models/constants'

interface PaymentSelectorProps {
  paymentList?: PaymentInfo[]
  onSelect: (payment: PaymentSelection) => void
  edcConnect?: boolean
  sentType: string
}

export default function PaymentSelector({ paymentList, onSelect, edcConnect, sentType }: PaymentSelectorProps) {
  const [selectedEDC, setSelectedEDC] = React.useState<'edc-qr' | 'edc-credit' | null>(null)

  // const clearButtonSelection = () => {
  //   paymentList?.forEach((_, index) => {
  //     const btn = document.querySelector(`.btnpay${index}`)
  //     btn?.classList.remove('btnpay-selected')
  //   })
  // }
  
  // const handleSelect = (payment: PaymentInfo, indexSelect: number) => {
  //   setSelectedEDC(null)
  //   clearButtonSelection()
  //   const btn = document.querySelector(`.btnpay${indexSelect}`)
  //   btn?.classList.add('btnpay-selected')
  //   onSelect(payment)
  // }
  
  const clearButtonSelection = () => {
    document.querySelectorAll('.btnpay').forEach((btn) => {
      btn.classList.remove('btnpay-selected')
    })
  }
  
  const handleSelect = (payment: PaymentInfo) => {
    setSelectedEDC(null)

    clearButtonSelection()

    const btn = document.querySelector(`.btnpay${payment.id}`)
    btn?.classList.add('btnpay-selected')

    onSelect(payment)
  }

  React.useEffect(() => {
    if (sentType !== OrderSentType.GRAB) return

    const grabPayment = paymentList?.find(
      (payment) => payment.code === 'grab'
    )

    if (grabPayment) {
      handleSelect(grabPayment)
    }
  }, [sentType, paymentList])

  const handleEDCSelect = (key: 'edc-qr' | 'edc-credit') => {
    setSelectedEDC(key)
    clearButtonSelection()
    onSelect({ edcType: key })
  }

  const getIcon = (paymentId: number) => {
    switch (paymentId) {
      case 6:
        return <QrCode2Rounded />
      case 5:
        return <CreditCardRounded />
      case 1:
        return <PaidOutlined />
      default:
        return <AccountBalanceWalletRounded />
    }
  }

  const renderEDCButton = (label: string, key: 'edc-qr' | 'edc-credit', onClick: () => void) => (
    <Item>
      <Button
        variant="contained"
        color="secondary"
        className={`btnpay ${selectedEDC === key ? 'btnpay-selected' : ''}`}
        onClick={onClick}
        disabled={sentType === OrderSentType.GRAB}>
        <div className="btn-payment-text">
          <CircleRounded
            style={{
              marginTop: -20,
              width: 15,
              height: 15,
              color: edcConnect ? '#27ae60' : '#FF0033',
              marginRight: -130,
            }}
          />
          <div className="btn-payment-icon"/>
         <Typography> {label}</Typography>
        </div>
      </Button>
    </Item>
  )

  return (
    <Box>
      <Grid container spacing={2}>
        <Grid sx={{ display: 'flex', justifyContent: 'space-between' }}>
          {paymentList
            ?.filter((payment) => payment.code !== 'grab')
            .map((payment) => (
            <Item key={payment.id}>
              <Button
                className={`btnpay btnpay${payment.id}`}
                onClick={() => handleSelect(payment)}
                variant="contained"
                color="secondary"
                disabled={
                  // sentType === OrderSentType.GRAB ? Number(payment.id) !== 11 : Number(payment.id) === 11
                  sentType === OrderSentType.GRAB
                }>
                <div className="btn-payment-text">
                  <div className="btn-payment-icon">{getIcon(Number(payment.id))}</div>
                  <Typography>{payment.name}</Typography>
                </div>
              </Button>
            </Item>
          ))}
        </Grid>

        <Grid container spacing={2} style={{ margin: 0 }}>
          <Grid>{renderEDCButton('EDC-พร้อมเพย์', 'edc-qr', () => handleEDCSelect('edc-qr'))}</Grid>
          <Grid>{renderEDCButton('EDC-บัตรเครดิต', 'edc-credit', () => handleEDCSelect('edc-credit'))}</Grid>

          <Grid sx={{ display: 'flex', justifyContent: 'space-between' }}>
            {paymentList
              ?.filter((payment) => payment.code === 'grab')
              .map((payment) => (
              <Item key={payment.id}>
                <Button
                  className={`btnpay btnpay${payment.id}`}
                  onClick={() => handleSelect(payment)}
                  variant="contained"
                  color="secondary"
                  disabled={
                    // sentType === OrderSentType.GRAB ? Number(payment.id) !== 11 : Number(payment.id) === 11
                    sentType !== OrderSentType.GRAB
                  }>
                  <div className="btn-payment-text">
                    <div className="btn-payment-icon">{getIcon(Number(payment.id))}</div>
                    <Typography>{payment.name}</Typography>
                  </div>
                </Button>
              </Item>
            ))}
            {/* {paymentList
              ?.filter((payment) => Number(payment.id) === 11)
              .map((payment, index) => (
              <Item key={payment.id}>
                <Button
                  className={`btnpay btnpay${index}`}
                  onClick={() => handleSelect(payment)}
                  variant="contained"
                  color="secondary"
                  disabled={sentType === OrderSentType.GRAB ? Number(payment.id) !== 11 : Number(payment.id) === 11}>
                  <div className="btn-payment-text">
                    <div className="btn-payment-icon">{getIcon(Number(payment.id))}</div>
                    <Typography>{payment.name}</Typography>
                  </div>
                </Button>
              </Item>
            ))} */}
          </Grid>
        </Grid>
      </Grid>
    </Box>
  )
}
